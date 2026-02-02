<script lang="ts">
	import Sidebar from "$lib/components/ui/sidebar/sidebar.svelte";
	import SidebarInset from "$lib/components/ui/sidebar/sidebar-inset.svelte";
	import SidebarProvider from "$lib/components/ui/sidebar/sidebar-provider.svelte";
	import SidebarTrigger from "$lib/components/ui/sidebar/sidebar-trigger.svelte";

	let { 
		sidebar,
		children,
		class: className = ""
	}: {
		sidebar: any;
		children: any;
		class?: string;
	} = $props();
</script>

<SidebarProvider>
	<div class="flex h-screen bg-background">
		{sidebar}
		
		<SidebarInset class="flex-1 flex flex-col {className}">
			<header class="border-b bg-background p-4 flex items-center gap-2">
				<SidebarTrigger />
				<h1 class="text-xl font-semibold">NSYNK Stash</h1>
			</header>
			
			<main class="flex-1 overflow-hidden">
				{@render children()}
			</main>
		</SidebarInset>
	</div>
</SidebarProvider>