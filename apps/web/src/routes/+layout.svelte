<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import {
PUBLIC_CONVEX_URL,
PUBLIC_NODE_ENV
	} from "$env/static/public"
  import { setupConvex, useConvexClient,  } from 'convex-svelte';
  import { api } from '../convex/_generated/api';
  import type { Id } from '../convex/_generated/dataModel';
  import { Toaster } from 'svelte-sonner';
	
	setupConvex(PUBLIC_CONVEX_URL, {
		logger: PUBLIC_NODE_ENV === 'development',
	})
	export const client = useConvexClient()

	// using the client for mutations looks like
	// const res = await client.mutation(api.clips.create_clip, {
	// 	clip: {
	// 		type: "text",
	// 		content: "Hello world!"
	// 	},
	// 	stash_id: "my-stash" as Id<"stashes">,
	// })
	
let { children } = $props();
</script>

<Toaster position="bottom-right" />
<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}