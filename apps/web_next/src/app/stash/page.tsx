"use client";

import { useDevice } from "@/components/device_context";
import { LoadingPage } from "@/components/loading_page";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";

export default function StashPage() {
  const router = useRouter();
  const { device, loading } = useDevice();

  useEffect(() => {
    if (!loading && !device) {
      toast.error("Failed to initialize your device! Reload the page.");
      router.push("/");
    }
  }, [loading, device, router]);

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 w-full">
      <div
        className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4"
      >
        <MessageCircle className="h-8 w-8 text-muted-foreground" />
      </div>

      <h2 className="text-xl font-semibold mb-2">Select a Stash</h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        Choose a stash from the sidebar to view and manage your synced data, or
        create a new stash to get started.
      </p>
    </div>
  );
}
