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

	const client = useConvexClient();
	let stashData = $state<
	{
    slug: string;
    clips: {
        _id: Id<"clip_items">;
        _creationTime: number;
        stash_id: Id<"stashes">;
        clip: {
            type: "text";
            content: string;
        } | {
            type: "image" | "document" | "video" | "audio";
            file_size_bytes: number;
            file_url: string;
            file_key: string;
        };
    }[];
    _id: Id<"stashes">;
    _creationTime: number;
    owner_device_id: string;
    one_time: boolean;
}|undefined
	>(undefined);
	let loading = $derived(stashData === undefined);
	let messages = $state<Message[]>([]);
</script>

<div class="flex flex-col h-full">
	<ChatMessages 
		messages={messages} 
		loading={loading}
		emptyMessage="This stash is empty. Add your first clip to get started!"
	/>
	
	<ChatInput 
		placeholder="Type your message or add a clip..."
		disabled={loading}
	/>
</div>