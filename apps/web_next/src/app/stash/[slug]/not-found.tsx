"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Plus, Search } from "lucide-react";

export default function StashNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="mx-auto max-w-md space-y-6">
        {/* Icon */}
        <div className="bg-muted mx-auto flex size-16 items-center justify-center rounded-full">
          <Search className="text-muted-foreground size-8" />
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Stash Not Found
          </h1>
          <p className="text-muted-foreground">
            The stash you're looking for doesn't exist or has been deleted. It
            might have been a one-time stash that's no longer available.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild variant="default" className="gap-2">
            <Link href="/stash">
              <Home className="size-4" />
              View My Stashes
            </Link>
          </Button>

          <Button asChild variant="outline" className="gap-2">
            <Link href="/stash">
              <Plus className="size-4" />
              Create New Stash
            </Link>
          </Button>
        </div>

        {/* Additional help text */}
        <div className="text-muted-foreground pt-4 text-sm">
          <p>
            One-time stashes are automatically deleted after viewing. If you
            need to share content permanently, create a regular stash instead.
          </p>
        </div>
      </div>
    </div>
  );
}
