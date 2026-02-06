"use client";

import { useDevice } from "@/components/device_context";
import { useMutation, useQuery } from "convex/react";
import { api, types, type Id } from "@nsynk/api";
import { useParams, useRouter } from "next/navigation";
import { ChatMessages } from "@/components/ChatMessages";
import { ChatInput } from "@/components/ChatInput";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { ConvexError } from "convex/values";

export default function StashPage() {
  const { device, loading: deviceLoading } = useDevice();
  const params = useParams();
  const slug = params.slug as string;
  const delete_stash = useMutation(api.clips.delete_stash);
  const stash_result = useQuery(api.clips.get_by_slug, {
    slug,
    caller_device_id: device ? device.deviceId : "skip",
  });
  const create_clip = useMutation(api.clips.create_clip);
  const [loading, setIsLoading] = useState(false);
  const router = useRouter();

  const didHandleOneTime = useRef(false);

  useEffect(() => {
    if (didHandleOneTime.current) return;

    const stash = stash_result?.res;
    if (!stash) return;

    if (stash.isVisitor && stash.one_time) {
      didHandleOneTime.current = true;

      // cache first
      sessionStorage.setItem("one_time_stash", JSON.stringify(stash));

      const clip_ids = stash.clips.map((clip) => clip._id);

      delete_stash({
        clip_ids,
        stash_id: stash._id,
        slug_id: stash.slug._id,
      })
        .catch(() => {})
        .finally(() => {
          router.replace("/one_time");
        });
    } else {
      return;
    }
  }, [stash_result, delete_stash, router]);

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

  if (stash_result === undefined) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-muted-foreground">Loading stash...</div>
      </div>
    );
  }

  const { error, res: stash } = stash_result;

  if (error || !stash) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-destructive font-bold">
          Stash not found: {error}
        </div>
      </div>
    );
  }

  const handleSend = async (message: string) => {
    if (stash.isVisitor) return;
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
      <div className="flex-1 overflow-auto">
        <ChatMessages
          slug={slug}
          messages={stash.clips
            .filter((clip) => !clip.system_clip)
            .map((clip) => ({
              id: clip._id as string,
              type: "user" as const,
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
      {stash.isVisitor ? (
        <p className="text-muted-foreground my-2 text-center text-sm">
          You are viewing this stash as a visitor. You can't send messages.
        </p>
      ) : stash.one_time && stash.clips.length === 1 ? (
        <p className="text-muted-foreground my-2 text-center text-sm">
          You are viewing a one time stash, you cannot edit it. but you can
          share it via the url!
        </p>
      ) : (
        <ChatInput
          placeholder="Type your message..."
          disabled={loading}
          onSend={handleSend}
        />
      )}
    </div>
  );
}
