<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	type AvatarProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		src?: string;
		alt?: string;
		delayMs?: number;
	};

	let { 
		class: className,
		src,
		alt,
		delayMs,
		ref = $bindable(null),
		children,
		...restProps 
	}: AvatarProps = $props();
</script>

<div 
	bind:this={ref}
	class={cn(
		"relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
		className
	)}
	{...restProps}
>
	{#if src}
		<img 
			class="aspect-square h-full w-full object-cover"
			{src}
			{alt}
		/>
	{:else}
		<div class="flex h-full w-full items-center justify-center rounded-full bg-muted">
			{@render children?.()}
		</div>
	{/if}
</div>