"use client";

import { useDevice } from "@/components/device_context";
import { useMutation, useQuery } from "convex/react";
import { api } from "@nsynk/api";
import { useParams } from "next/navigation";
import { ChatMessages } from "@/components/ChatMessages";
import { ChatInput } from "@/components/ChatInput";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function StashPage() {
  const { device, loading: deviceLoading } = useDevice();
  const params = useParams();
  const slug = params.slug as string;
  const [isLoading, setIsLoading] = useState(false);
  const [stashData, setStashData] = useState<any>(null);
  const [loadingStash, setLoadingStash] = useState(true);

  const getStash = useMutation(api.clips.get_by_slug);
  const createClip = useMutation(api.clips.create_clip);

  useEffect(() => {
    if (device && slug) {
      loadStash();
    }
  }, [device, slug]);

  const loadStash = async () => {
    if (!device || !slug) return;

    setLoadingStash(true);
    try {
      const result = await getStash({
        slug,
        caller_device_id: device.deviceId,
      });
      setStashData(result);
    } catch (error) {
      toast.error("Failed to load stash");
      setStashData(null);
    } finally {
      setLoadingStash(false);
    }
  };

  if (deviceLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-muted-foreground">Loading device...</div>
      </div>
    );
  }

  if (!device) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-destructive">Device not found</div>
      </div>
    );
  }

  if (loadingStash) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-muted-foreground">Loading stash...</div>
      </div>
    );
  }

  if (stashData === null) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-destructive">Stash not found</div>
      </div>
    );
  }

  const messages =
    stashData?.clips?.map((clip: any) => ({
      id: clip._id as string,
      type: clip.system_clip ? "system" : "user",
      content:
        clip.clip.type === "text"
          ? clip.clip.content
          : `${clip.clip.file_name}`,
      timestamp: new Date(clip._creationTime),
      clipType: clip.clip.type,
    })) || [];

  const handleSend = async (message: string) => {
    if (!device || !stashData) return;

    setIsLoading(true);
    try {
      await createClip({
        stash_id: stashData._id,
        clip: {
          type: "text",
          content: message,
        },
      });
      // Reload stash to show new message
      await loadStash();
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex-1 overflow-hidden">
        <ChatMessages
          messages={messages}
          loading={loadingStash}
          emptyMessage="This stash is empty. Add your first clip to get started!"
        />
      </div>
      <ChatInput
        placeholder="Type your message..."
        disabled={isLoading}
        onSend={handleSend}
      />
    </div>
  );
}
