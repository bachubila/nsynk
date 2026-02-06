"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "@/components/ui/sidebar";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Menu } from "lucide-react";
import { useDevice } from "@/components/device_context";
import { useMutation, useQuery } from "convex/react";
import { api } from "@nsynk/api";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

interface ChatLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function ChatLayout({ children, className = "" }: ChatLayoutProps) {
  const { device, loading } = useDevice();
  const router = useRouter();
  const [creating_stash, set_creating_stash] = useState(false);
  const [popover_open, set_popover_open] = useState(false);
  const pathname = usePathname().split("/stash/")[1];
  const stashes = useQuery(
    api.devices.get_all_stashes_with_slug,
    device ? { device_id: device.deviceId } : "skip",
  );

  const create_stash = useMutation(api.stash.create_new);

  function create_new_stash(one_time: boolean) {
    if (!device) {
      toast.error("Device not found! Reload the page");
      return;
    }
    set_creating_stash(true);
    create_stash({ one_time, caller_device_id: device.deviceId })
      .then((slug) => {
        toast.success("Stash created successfully!");
        router.push(`/stash/${slug.new_slug}`);
      })
      .catch((error) => {
        toast.error("Failed to create stash!");
        return;
      })
      .finally(() => {
        set_creating_stash(false);
      });
  }

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="flex h-[60px] flex-col items-start justify-center border-b px-4">
        <h2 className="text-lg font-semibold">Your Stashes</h2>
        <p className="text-muted-foreground text-sm">
          {stashes === undefined ? "Loading..." : stashes.length} stashes
        </p>
      </div>

      <div className="flex-1 overflow-auto p-2">
        {loading || !device || stashes === undefined ? (
          <div className="text-muted-foreground">Loading...</div>
        ) : stashes.length === 0 ? (
          <div className="text-muted-foreground text-center">
            <MessageCircle className="mx-auto mb-2 h-8 w-8" />
            <p className="text-sm">No stashes yet</p>
            <p className="text-xs">Create your first stash to get started</p>
          </div>
        ) : (
          <div className="space-y-2">
            {stashes.map((stash) => (
              <Link
                key={stash._id}
                href={`/stash/${stash.slug}`}
                className={`block ${pathname === stash.slug ? "bg-accent" : ""} oveflow-hidden`}
              >
                <div className="hover:bg-accent border p-3 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">{stash.slug}</div>
                    {stash.one_time && (
                      <Badge variant="secondary" className="text-xs">
                        One-time
                      </Badge>
                    )}
                  </div>
                  <div className="text-muted-foreground mt-1 text-xs">
                    Created {new Date(stash._creationTime).toLocaleDateString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="border-t p-4">
        <Popover open={popover_open} onOpenChange={set_popover_open}>
          <PopoverTrigger asChild>
            <Button
              className="hover:bg-accent-foreground w-full cursor-pointer"
              size="sm"
              disabled={creating_stash}
            >
              Create New Stash
            </Button>
          </PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Choose Stash Type</PopoverTitle>
              <PopoverDescription>
                Select whether you want a one-time or persistent stash.
              </PopoverDescription>
            </PopoverHeader>
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                className="flex-1 cursor-pointer"
                onClick={() => {
                  set_popover_open(false);
                  create_new_stash(true);
                }}
              >
                One-time
              </Button>
              <Button
                className="hover:bg-primary/90 flex-1 cursor-pointer bg-black"
                onClick={() => {
                  set_popover_open(false);
                  create_new_stash(false);
                }}
              >
                Persistent
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
  return (
    <SidebarProvider>
      <div className="bg-background flex h-screen w-full overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex">
          <Sidebar>
            <SidebarContent />
          </Sidebar>
        </div>

        {/* Mobile Sidebar */}
        {/*<Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>*/}

        <SidebarInset className={`flex flex-1 flex-col ${className}`}>
          <header className="bg-muted flex h-[60px] items-center gap-2 border-b p-4">
            <SidebarTrigger className="cursor-pointer" />
            <div className="text-muted-foreground text-center text-sm">
              {pathname === "one_time" ? (
                <div>
                  This stash has been permanently deleted and is displayed from
                  a temporary local copy. Refreshing the page will remove
                  access.
                </div>
              ) : (
                <p>
                  Welcome to your stash, it will always be available at{" "}
                  <Link
                    href={`https://nsynk.vercel.app/stash/${pathname}`}
                    className="decoration-primary underline decoration-2"
                  >
                    https://nsynk.vercel.app/stash/{pathname}
                  </Link>
                </p>
              )}
            </div>
          </header>

          <main className="flex-1 overflow-hidden">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
