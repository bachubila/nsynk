<script lang="ts">
	import ScrollArea from "$lib/components/ui/scroll-area/scroll-area.svelte";
	import Avatar from "$lib/components/ui/avatar/avatar.svelte";
	import Skeleton from "$lib/components/ui/skeleton/skeleton.svelte";
	import type { Message } from "$lib/types/stash";
	import MessageItem from "./MessageItem.svelte";

	let { 
		messages, 
		loading, 
		emptyMessage = "No messages yet. Start by adding your first clip!"
	}: {
		messages: Message[] | undefined;
		loading: boolean;
		emptyMessage?: string;
	} = $props();
</script>

<ScrollArea class="flex-1 p-4">
	{#if loading}
		<div class="space-y-4">
			{#each Array(3) as _, i}
				<div class="flex gap-3 {i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}">
					<Skeleton class="h-10 w-10 rounded-full" />
					<div class="flex-1 space-y-2">
						<Skeleton class="h-4 w-1/3" />
						<Skeleton class="h-16 w-full" />
					</div>
				</div>
			{/each}
		</div>
	{:else if messages && messages.length > 0}
		<div class="space-y-4">
			{#each messages as message (message.id)}
				<MessageItem {message} />
			{/each}
		</div>
	{:else}
		<div class="flex flex-col items-center justify-center h-full text-center">
			<p class="text-muted-foreground text-lg">{emptyMessage}</p>
		</div>
	{/if}
</ScrollArea>