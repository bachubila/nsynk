<script lang="ts">
	import Avatar from "$lib/components/ui/avatar/avatar.svelte";
	import type { Message } from "$lib/types/stash";
	import { Mic, Image, File } from "@lucide/svelte";

	let { message }: { message: Message } = $props();

	const isSystem = $derived(message.type === 'system');
	const isUser = $derived(message.type === 'user');
	
	function formatTime(date: Date) {
		return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
	}

	function getFileIcon(type: string) {
		switch (type) {
			case 'image': return Image;
			case 'audio': return Mic;
			case 'document': 
			case 'video': 
			default: return File;
		}
	}

	const fileIcon = $derived(message.clipType ? getFileIcon(message.clipType) : File);
</script>

<div class="flex gap-3" class:flex-row-reverse={isUser} class:flex-row={!isUser}>
	<Avatar class={isSystem ? 'bg-primary text-primary-foreground' : 'bg-muted'}>
		{#if isSystem}
			N
		{:else if isUser}
			U
		{:else}
			A
		{/if}
	</Avatar>
	
	<div class="flex-1 max-w-2xl">
		<div class="flex items-baseline gap-2 mb-1" class:flex-row-reverse={isUser} class:flex-row={!isUser}>
			<span class="font-medium text-sm">
				{#if isSystem}
					NSYNK
				{:else if isUser}
					You
				{:else}
					Assistant
				{/if}
			</span>
			<span class="text-xs text-muted-foreground">
				{formatTime(message.timestamp)}
			</span>
		</div>
		
	<div class="rounded-lg p-3 {isSystem ? 'bg-primary/10 border border-primary/20' : isUser ? 'bg-muted' : 'bg-background border'}">
			{#if message.clipType && message.clipType !== 'text'}
				<div class="flex items-center gap-2">
					{#if message.clipType === 'image'}
						<img 
							src={message.content}
							alt={message.fileName || 'Image'} 
							class="max-w-full h-auto rounded-md"
						/>
					{:else}
						<div class="flex items-center gap-2 p-2 border rounded-md">
							{fileIcon}
							<span class="text-sm">{message.fileName || 'File'}</span>
						</div>
					{/if}
				</div>
			{:else}
				<p class="text-sm whitespace-pre-wrap">{message.content}</p>
			{/if}
		</div>
	</div>
</div>