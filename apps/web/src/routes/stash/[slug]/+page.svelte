<script lang="ts">
  import ChatMessages from "$lib/components/stash/ChatMessages.svelte";
  import ChatInput from "$lib/components/stash/ChatInput.svelte";
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { getOrCreateDeviceId } from "$lib/hooks/device";
  import { useConvexClient } from "convex-svelte";
  import { api } from "../../../convex/_generated/api";
  import type { Message } from "$lib/types/stash";
  import type { Id } from "../../../convex/_generated/dataModel";
  import { ConvexError } from "convex/values";
  import { toast } from "svelte-sonner";
  import { goto } from "$app/navigation";

  const client = useConvexClient();
  let stashData = $state<
    | {
        slug: string;
        clips: {
          _id: Id<"clip_items">;
          _creationTime: number;
          stash_id: Id<"stashes">;
          clip:
            | {
                type: "text";
                content: string;
              }
            | {
                type: "image" | "document" | "video" | "audio";
                file_size_bytes: number;
                file_hash: string;
                file_name: string;
                file_url: string;
                file_key: string;
              };
        }[];
        _id: Id<"stashes">;
        _creationTime: number;
        owner_device_id: string;
        one_time: boolean;
      }
    | undefined
  >(undefined);
  let loading = $derived.by(() => stashData === undefined);
  let messages = $state<Message[]>([]);

  onMount(async () => {
    try {
      const device = await getOrCreateDeviceId();
      const slug = page.params.slug;

      if (device && slug) {
        const result = await client.mutation(api.clips.get_by_slug, {
          slug,
          caller_device_id: device.deviceId,
        });
        stashData = result;

        messages = result.clips.map((clip) => ({
          id: clip._id as string,
          clipType: clip.clip.type,
          content: clip.clip.type === "text" ? clip.clip.content : "Empty clip",
          type: "user" as "user" | "system" | "assistant",
          timestamp: new Date(clip._creationTime),
          fileName:
            clip.clip.type !== "text" ? clip.clip.file_name : "Unnamed file",
        }));
      }
    } catch (error: unknown) {
      if (error instanceof ConvexError) {
        toast.error(String(error.data));
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Server error when loading stash! Please reload the page.");
      }
    } finally {
      loading = false;
      goto("/stash");
    }
  });
</script>

<div class="flex flex-col h-full">
  <ChatMessages
    {messages}
    {loading}
    emptyMessage="This stash is empty. Add your first clip to get started!"
  />

  <ChatInput
    placeholder="Type your message or add a clip..."
    disabled={loading}
  />
</div>
