"use client";

import { useEffect, useState } from "react";
import { ChatMessages } from "@/components/ChatMessages";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { api, type Id } from "@nsynk/api";
import { LoadingPage } from "@/components/loading_page";
import { toast } from "sonner";
import { useMutation } from "convex/react";

type OneTimeStash = {
  slug: {
    _id: Id<"slugs">;
    _creationTime: number;
    slug: string;
    stash_id: Id<"stashes">;
  };
  clips: {
    _id: Id<"clip_items">;
    _creationTime: number;
    stash_id: Id<"stashes">;
    system_clip: boolean;
    clip:
      | {
          type: "text";
          content: string;
        }
      | {
          type: "audio" | "video" | "image" | "document";
          file_size_bytes: number;
          file_hash: string;
          file_name: string;
          file_url: string;
          file_key: string;
        };
  }[];
  isVisitor: boolean;
  _id: Id<"stashes">;
  _creationTime: number;
  owner_device_id: string;
  one_time: boolean;
};

export default function OneTimeStashPage() {
  const router = useRouter();
  const [stash, setStash] = useState<OneTimeStash | null>(null);
  const [cache_read, setCacheRead] = useState(false);
  const [loading, setLoading] = useState(false);
  const delete_stash = useMutation(api.clips.delete_stash);

  useEffect(() => {
    setLoading(true);
    const raw = sessionStorage.getItem("one_time_stash");

    if (!raw) {
      setStash(null);
      setLoading(false);
      setCacheRead(true);
      toast.error("Stash not found");
      router.push("/stash");
      return;
    }

    try {
      const parsed = JSON.parse(raw) as OneTimeStash;
      setStash(parsed);
    } catch {
      setStash(null);
    } finally {
      // burn after read
      setCacheRead(true);
      setLoading(false);
    }
  }, [router, toast]);

  if (loading) {
    return <LoadingPage />;
  }

  if (!stash) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
        <p className="text-muted-foreground">
          This one-time stash is no longer available.
        </p>
        <Button
          variant="outline"
          className="cursor-pointer"
          onClick={() => router.replace("/stash")}
        >
          Go home
        </Button>
      </div>
    );
  }

  if (cache_read) {
    sessionStorage.removeItem("one_time_stash");
    setCacheRead(false);

    const clip_ids = stash.clips.map((clip) => clip._id);

    delete_stash({
      clip_ids,
      stash_id: stash._id,
      slug_id: stash.slug._id,
    })
      .catch(() => {})
      .finally(() => {});
  }
  return (
    <div className="h-screen">
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col">
        <div className="bg-muted text-muted-foreground border-b px-4 py-2 text-center text-sm">
          This stash has been permanently deleted and is displayed from a
          temporary local copy. Refreshing the page will remove access.
        </div>

        <div className="flex-1 overflow-auto">
          <ChatMessages
            showSystemMessage={false}
            loading={false}
            emptyMessage="This stash was empty."
            messages={stash.clips.map((clip) => ({
              id: clip._id,
              type: clip.system_clip ? "system" : "user",
              content:
                clip.clip.type === "text"
                  ? (clip.clip.content ?? "")
                  : (clip.clip.file_name ?? ""),
              timestamp: new Date(clip._creationTime),
              clipType: clip.clip.type,
            }))}
          />
        </div>
      </div>
    </div>
  );
}
