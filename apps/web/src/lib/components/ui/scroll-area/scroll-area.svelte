<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	type ScrollAreaProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;

	let { 
		class: className,
		ref = $bindable(null),
		children,
		...restProps 
	}: ScrollAreaProps = $props();
</script>

<div 
	bind:this={ref}
	class={cn("relative overflow-hidden", className)}
	{...restProps}
>
	<div class="h-full w-full overflow-auto">
		{@render children?.()}
	</div>
</div>