"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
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
            Page Not Found
          </h1>
          <p className="text-muted-foreground">
            Sorry, we couldn't find the page you're looking for. The page might
            have been removed, renamed, or is temporarily unavailable.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild variant="default" className="gap-2">
            <Link href="/stash">
              <Home className="size-4" />
              Go to Stash
            </Link>
          </Button>

          <Button
            variant="outline"
            className="cursor-pointer"
            onClick={() => window.history.back()}
          >
            <span className="flex items-center gap-2">
              <ArrowLeft className="size-4" />
              Go Back
            </span>
          </Button>
        </div>

        {/* Additional help text */}
        <div className="text-muted-foreground pt-4 text-sm">
          <p>
            If you think this is an error, please contact support or try
            searching for what you were looking for.
          </p>
        </div>
      </div>
    </div>
  );
}
