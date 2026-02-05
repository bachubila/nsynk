"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "@/components/ui/sidebar";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Menu } from "lucide-react";
import { useDevice } from "@/components/device_context";
import { useQuery } from "convex/react";
import { api } from "@nsynk/api";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MessageCircle } from "lucide-react";
import { ChatInput } from "./ChatInput";

interface ChatLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function ChatLayout({ children, className = "" }: ChatLayoutProps) {
  const { device, loading } = useDevice();

  const stashes = useQuery(
    api.devices.get_all_stashes_with_slug,
    device ? { device_id: device.deviceId } : "skip",
  );

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="border-b p-4">
        <h2 className="text-lg font-semibold">Your Stashes</h2>
        <p className="text-muted-foreground text-sm">
          {stashes?.length || 0} stashes
        </p>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {loading || !device ? (
          <div className="text-muted-foreground">Loading...</div>
        ) : !stashes || stashes.length === 0 ? (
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
                className="block"
              >
                <div className="hover:bg-accent rounded-lg border p-3 transition-colors">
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
        <Button className="w-full" size="sm">
          Create New Stash
        </Button>
      </div>
    </div>
  );

  return (
    <SidebarProvider>
      <div className="bg-background flex h-screen">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex">
          <Sidebar>
            <SidebarContent />
          </Sidebar>
        </div>

        {/* Mobile Sidebar */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0">
            <SidebarContent />
          </SheetContent>
        </Sheet>

        <SidebarInset className={`flex flex-1 flex-col ${className}`}>
          <header className="bg-background flex items-center gap-2 border-b p-4">
            <SidebarTrigger />
            <h1 className="text-xl font-semibold">NSYNK Stash</h1>
          </header>

          <main className="flex-1 overflow-hidden">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
