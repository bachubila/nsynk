<script lang="ts">
	import Button from "$lib/components/ui/button/button.svelte";
	import Input from "$lib/components/ui/input/input.svelte";
	import { Mic, Image, Paperclip, Send } from "@lucide/svelte";

	let { 
		placeholder = "Type your message...", 
		disabled = false 
	}: {
		placeholder?: string;
		disabled?: boolean;
	} = $props();

	let messageText = $state("");

	function handleSend() {
		if (messageText.trim()) {
			// TODO: Handle send logic
			console.log("Sending:", messageText);
			messageText = "";
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === "Enter" && !event.shiftKey) {
			event.preventDefault();
			handleSend();
		}
	}
</script>

<div class="border-t bg-background p-4">
	<div class="flex items-end gap-2">
		<div class="flex gap-1">
			<Button variant="ghost" size="icon-sm" disabled title="Audio recording">
				<Mic class="h-4 w-4" />
			</Button>
			<Button variant="ghost" size="icon-sm" disabled title="Upload file">
				<Paperclip class="h-4 w-4" />
			</Button>
			<Button variant="ghost" size="icon-sm" disabled title="Upload image">
				<Image class="h-4 w-4" />
			</Button>
		</div>
		
		<Input
			bind:value={messageText}
			{placeholder}
			{disabled}
			onkeydown={handleKeydown}
			class="flex-1"
		/>
		
		<Button 
			size="icon-sm" 
			onclick={handleSend}
			disabled={disabled || !messageText.trim()}
		>
			<Send class="h-4 w-4" />
		</Button>
	</div>
</div>