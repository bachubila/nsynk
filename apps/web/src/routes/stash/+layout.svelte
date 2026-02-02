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
  import ChatInput from "$lib/components/stash/ChatInput.svelte";
  import * as Sheet from "$lib/components/ui/sheet/index.js";

  const client = useConvexClient();

  let { children } = $props();

  let deviceReady = $state(false);
  let device_id: string | undefined;
  let loading = $state(true);
  let stashes: StashWithSlug[] = [];
  let createStashDialogOpen = $state(false);

  onMount(async () => {
    try {
      const device = await getOrCreateDeviceId();

      device_id = device.deviceId;
      const result = await client.mutation(
        api.devices.get_all_stashes_with_slug,
        { device_id: device.deviceId },
      );

      stashes = result;
      console.log("Stashes for device: ", stashes, device.deviceId);
    } catch (err) {
      console.log(err);
      toast.error("Failed to initialize device");
      goto("/");
      return;
    } finally {
      deviceReady = true;
      loading = false;
    }
  });

  async function handle_create_new_stash(one_time: boolean) {
    if (!device_id) {
      toast.error("Device ID not available");
      return;
    }
    try {
      console.log("Fetching stashes with device: ", device_id);

      await client.mutation(api.devices.create_stash, {
        device_id: device_id,
        one_time,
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

{#if !deviceReady}
  <div class="p-4 space-y-2">
    <Skeleton class="h-6 w-3/4" />
    <Skeleton class="h-4 w-1/2" />
  </div>
{:else}
  <SidebarProvider>
    <div class="flex h-screen bg-background w-screen max-w-full">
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
              <Button
                size="sm"
                onclick={() => {
                  createStashDialogOpen = true;
                }}>Create new stash</Button
              >
            </SidebarMenu>
          {:else}
            <div
              class="flex flex-col items-center justify-center h-64 text-center p-4"
            >
              <p class="text-muted-foreground mb-4">No stashes yet</p>
              <Button
                size="sm"
                onclick={() => {
                  createStashDialogOpen = true;
                }}>Create your first stash</Button
              >
            </div>
          {/if}
        </SidebarContent>
      </Sidebar>

      <SidebarInset class="flex-1 flex flex-col w-full">
        <header class="border-b bg-background p-4 flex items-center gap-2">
          <SidebarTrigger />
          <h1 class="text-xl font-semibold">NSYNK Stash</h1>
        </header>

        <main class="flex flex-col h-full w-full">
          {@render children?.()}

          <ChatInput
            placeholder="Type your message or add a clip..."
            disabled={loading}
          />
        </main>
      </SidebarInset>
    </div>

    <!-- Create Stash Dialog -->
    <Sheet.Root bind:open={createStashDialogOpen}>
      <Sheet.Portal>
        <Sheet.Overlay />
        <Sheet.Content>
          <Sheet.Header>
            <Sheet.Title>Create New Stash</Sheet.Title>
            <Sheet.Description>
              Choose what type of stash you want to create
            </Sheet.Description>
          </Sheet.Header>

          <div class="flex flex-col gap-4 py-4">
            <div class="space-y-2">
              <h3 class="font-medium">Stash Type</h3>
              <div class="grid grid-cols-1 gap-3">
                <button
                  class="p-4 border rounded-lg text-left hover:bg-accent transition-colors"
                  onclick={() => {
                    handle_create_new_stash(false);
                    createStashDialogOpen = false;
                  }}
                >
                  <div class="font-medium">Persistent Stash</div>
                  <div class="text-sm text-muted-foreground">
                    This stash will be saved permanently and can be accessed
                    anytime
                  </div>
                </button>

                <button
                  class="p-4 border rounded-lg text-left hover:bg-accent transition-colors"
                  onclick={() => {
                    handle_create_new_stash(true);
                    createStashDialogOpen = false;
                  }}
                >
                  <div class="font-medium">One-time Stash</div>
                  <div class="text-sm text-muted-foreground">
                    This stash will be deleted after viewing once
                  </div>
                </button>
              </div>
            </div>
          </div>

          <Sheet.Footer>
            <Sheet.Close>
              <Button variant="outline">Cancel</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Content>
      </Sheet.Portal>
    </Sheet.Root>
  </SidebarProvider>
{/if}
