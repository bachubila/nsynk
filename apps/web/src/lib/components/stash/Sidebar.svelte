<script lang="ts">
	import Sidebar from "$lib/components/ui/sidebar/sidebar.svelte";
	import SidebarContent from "$lib/components/ui/sidebar/sidebar-content.svelte";
	import SidebarHeader from "$lib/components/ui/sidebar/sidebar-header.svelte";
	import SidebarMenu from "$lib/components/ui/sidebar/sidebar-menu.svelte";
	import SidebarMenuItem from "$lib/components/ui/sidebar/sidebar-menu-item.svelte";
	import SidebarMenuButton from "$lib/components/ui/sidebar/sidebar-menu-button.svelte";
	import Button from "$lib/components/ui/button/button.svelte";
	import { page } from "$app/state";
	import type { StashWithSlug } from "$lib/types/stash";
	import Skeleton from "$lib/components/ui/skeleton/skeleton.svelte";

	let { stashes, loading, createNewStash }: {
		stashes: StashWithSlug[] | undefined;
		loading: boolean;
		createNewStash: () => void;
	} = $props();
</script>

<Sidebar>
	<SidebarHeader class="border-b p-4">
		<h2 class="text-lg font-semibold">Your Stashes</h2>
	</SidebarHeader>
	
	<SidebarContent class="flex-1 overflow-y-auto p-2">
		{#if loading}
			<div class="space-y-2">
				{#each Array(5) as _}
					<div class="p-3 space-y-2">
						<Skeleton class="h-4 w-3/4" />
						<Skeleton class="h-3 w-1/2" />
					</div>
				{/each}
			</div>
		{:else if stashes && stashes.length > 0}
			<SidebarMenu>
				{#each stashes as stash}
					<SidebarMenuItem>
						<div class="w-full">
							<a 
								href="/stash/{stash.slug}" 
								class="block w-full p-2 rounded-md hover:bg-accent {page.url.pathname === `/stash/${stash.slug}` ? 'bg-accent' : ''}"
							>
								<div class="flex flex-col items-start">
									<span class="font-medium">{stash.slug || 'Untitled Stash'}</span>
									<span class="text-xs text-muted-foreground">
										{stash.one_time ? 'One-time' : 'Persistent'}
									</span>
								</div>
							</a>
						</div>
					</SidebarMenuItem>
				{/each}
			</SidebarMenu>
		{:else}
			<div class="flex flex-col items-center justify-center h-64 text-center p-4">
				<p class="text-muted-foreground mb-4">No stashes yet</p>
				<Button size="sm" onclick={createNewStash}>Create your first stash</Button>
			</div>
		{/if}
	</SidebarContent>
</Sidebar>