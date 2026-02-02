<script lang="ts">
	import EmptyState from "$lib/components/stash/EmptyState.svelte";
	import { MessageCircle } from "@lucide/svelte";
</script>

<div class="flex flex-col items-center justify-center h-full text-center p-8">
	<div class="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
		<MessageCircle class="h-8 w-8 text-muted-foreground" />
	</div>
	
	<h2 class="text-xl font-semibold mb-2">Select a Stash</h2>
	<p class="text-muted-foreground mb-6 max-w-md">Choose a stash from the sidebar to view and manage your synced data, or create a new stash to get started.</p>
</div>