<script lang="ts">
  import Sidebar from "$lib/components/ui/sidebar/sidebar.svelte";
  import SidebarContent from "$lib/components/ui/sidebar/sidebar-content.svelte";
  import SidebarHeader from "$lib/components/ui/sidebar/sidebar-header.svelte";
  import SidebarMenu from "$lib/components/ui/sidebar/sidebar-menu.svelte";
  import SidebarMenuItem from "$lib/components/ui/sidebar/sidebar-menu-item.svelte";
  import SidebarMenuButton from "$lib/components/ui/sidebar/sidebar-menu-button.svelte";
  import SidebarInset from "$lib/components/ui/sidebar/sidebar-inset.svelte";
  import SidebarProvider from "$lib/components/ui/sidebar/sidebar-provider.svelte";
  import SidebarTrigger from "$lib/components/ui/sidebar/sidebar-trigger.svelte";
  import Button from "$lib/components/ui/button/button.svelte";
  import Skeleton from "$lib/components/ui/skeleton/skeleton.svelte";
  import { onMount } from "svelte";
  import { getOrCreateDeviceId } from "$lib/hooks/device";
  import { useConvexClient } from "convex-svelte";
  import { api } from "../../convex/_generated/api";
  import type { StashWithSlug } from "../../convex/types";
  import { goto } from "$app/navigation";
  import { ConvexError } from "convex/values";
  import { toast } from "svelte-sonner";

  const client = useConvexClient();
  let { children } = $props();
  let device_id: string | undefined;
  let stashes = $state<StashWithSlug[]>([]);
  let loading = $state(true);

  onMount(async () => {
    try {
      const device = await getOrCreateDeviceId();
      device_id = device.deviceId;

      if (device_id) {
        const result = await client.mutation(
          api.devices.get_all_stashes_with_slug,
          { device_id: device_id },
        );
        stashes = result;
      }
    } catch (error) {
      console.error("Failed to load device or stashes:", error);
    } finally {
      loading = false;
    }
  });

  async function handleCreateNewStash() {
    if (!device_id) return;

    try {
      await client.mutation(api.devices.create_stash, {
        device_id: device_id,
        one_time: false,
      });

      // Reload stashes
      const result = await client.mutation(
        api.devices.get_all_stashes_with_slug,
        { device_id: device_id },
      );
      stashes = result;
    } catch (error: unknown) {
      if (error instanceof ConvexError) {
        toast.error(String(error.data));
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error(
          "Server error when loading stashes! Please reload the page.",
        );
      }
    } finally {
      loading = false;
      goto("/stash");
    }
  }
</script>

<SidebarProvider>
  <div class="flex h-screen bg-background">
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
                <SidebarMenuButton>
                  <a href="/stash/{stash.slug}" class="w-full">
                    <div class="flex flex-col items-start">
                      <span class="font-medium"
                        >{stash.slug || "Untitled Stash"}</span
                      >
                      <span class="text-xs text-muted-foreground">
                        {stash.one_time ? "One-time" : "Persistent"}
                      </span>
                    </div>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            {/each}
          </SidebarMenu>
        {:else}
          <div
            class="flex flex-col items-center justify-center h-64 text-center p-4"
          >
            <p class="text-muted-foreground mb-4">No stashes yet</p>
            <Button size="sm" onclick={handleCreateNewStash}
              >Create your first stash</Button
            >
          </div>
        {/if}
      </SidebarContent>
    </Sidebar>

    <SidebarInset class="flex-1 flex flex-col">
      <header class="border-b bg-background p-4 flex items-center gap-2">
        <SidebarTrigger />
        <h1 class="text-xl font-semibold">NSYNK Stash</h1>
      </header>

      <main class="flex-1 overflow-hidden">
        {@render children?.()}
      </main>
    </SidebarInset>
  </div>
</SidebarProvider>
