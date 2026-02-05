"use client";

import { useDevice } from "@/components/device_context";
import { useMutation, useQuery } from "convex/react";
import { api, types, type Id } from "@nsynk/api";
import { useParams, useRouter } from "next/navigation";
import { ChatMessages } from "@/components/ChatMessages";
import { ChatInput } from "@/components/ChatInput";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { ConvexError } from "convex/values";

export default function StashPage() {
  const { device, loading: deviceLoading } = useDevice();
  const params = useParams();
  const slug = params.slug as string;
  const get_stash = useMutation(api.clips.get_by_slug);
  const create_clip = useMutation(api.clips.create_clip);
  const [stash, setStash] = useState<types.StashWithClips | null>(null);
  const [loading_stash, setLoadingStash] = useState(true);
  const [loading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchStash = async () => {
      if (!device) return;
      await get_stash({
        slug,
        caller_device_id: device.deviceId,
      })
        .then((data) => {
          setStash(data);
          setLoadingStash(false);
        })
        .catch((e) => {
          if (e instanceof ConvexError) {
            toast.error(String(e.data));
          } else if (e instanceof Error) {
            toast.error("Failed to load stash");
          } else {
            toast.error("Unknown error occurred");
          }
          setLoadingStash(false);
          router.push("/stash");
        });
    };
    fetchStash();
  }, [get_stash, slug, device, router]);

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

  if (loading_stash) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-muted-foreground">Loading stash...</div>
      </div>
    );
  }

  if (stash === null) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-destructive">Stash not found</div>
      </div>
    );
  }

  const handleSend = async (message: string) => {
    setIsLoading(true);

    await create_clip({
      stash_id: stash._id as Id<"stashes">,
      clip: {
        type: "text",
        content: message,
      },
    })
      .then(async (res) => {
        toast.success("Message sent!");
        const stash = await get_stash({
          slug,
          caller_device_id: device.deviceId,
        });
        setStash(stash);
      })
      .catch((error) => {
        if (error instanceof ConvexError) {
          toast.error(String(error.data));
        } else if (error instanceof Error) {
          toast.error(String(error.message));
        } else {
          toast.error("Failed to send message. Please try again.");
        }
      });

    setIsLoading(false);
  };

  return (
    <div className="flex h-full w-full flex-col">
      <div className="no-scrollbar flex-1 overflow-auto">
        <ChatMessages
          slug={slug}
          messages={stash.clips.map((clip) => ({
            id: clip._id as string,
            type: clip.system_clip ? "system" : ("user" as "user" | "system"),
            content:
              clip.clip.type === "text"
                ? clip.clip.content
                : `${clip.clip.file_name}`,
            timestamp: new Date(clip._creationTime),
            clipType: clip.clip.type,
          }))}
          loading={loading}
          emptyMessage="This stash is empty. Add your first clip to get started!"
        />
      </div>
      <ChatInput
        placeholder="Type your message..."
        disabled={loading}
        onSend={handleSend}
      />
    </div>
  );
}
