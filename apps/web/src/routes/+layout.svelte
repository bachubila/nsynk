<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import {
PUBLIC_CONVEX_URL
	} from "$env/static/public"
  import { setupConvex } from 'convex-svelte';
  import { NODE_ENV } from '$env/static/private';
	
	setupConvex(PUBLIC_CONVEX_URL, {
		logger: NODE_ENV === 'development',
	})
	
let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
{@render children()}