<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.svg";
  import { PUBLIC_CONVEX_URL, PUBLIC_NODE_ENV } from "$env/static/public";
  import { setupConvex, useConvexClient } from "convex-svelte";
  import { Toaster } from "svelte-sonner";

  setupConvex(PUBLIC_CONVEX_URL, {
    logger: PUBLIC_NODE_ENV === "development",
  });
  export const client = useConvexClient();

  let { children } = $props();
</script>

<Toaster position="top-center" />
<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}
