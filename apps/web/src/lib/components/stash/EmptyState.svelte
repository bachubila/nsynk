<script lang="ts">
	import Button from "$lib/components/ui/button/button.svelte";
	import { Plus } from "@lucide/svelte";

	let { 
		title = "No Stashes Yet", 
		description = "Create your first stash to start syncing data across devices.",
		actionText = "Create New Stash",
		onAction
	}: {
		title?: string;
		description?: string;
		actionText?: string;
		onAction?: () => void;
	} = $props();
</script>

<div class="flex flex-col items-center justify-center h-full text-center p-8">
	<div class="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
		<Plus class="h-8 w-8 text-muted-foreground" />
	</div>
	
	<h2 class="text-xl font-semibold mb-2">{title}</h2>
	<p class="text-muted-foreground mb-6 max-w-md">{description}</p>
	
	{#if onAction}
		<Button onclick={onAction}>
			<Plus class="h-4 w-4 mr-2" />
			{actionText}
		</Button>
	{/if}
</div>