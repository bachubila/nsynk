<script lang="ts" module>
  import { writable, type Writable } from "svelte/store";

  export const selectedTab: Writable<string> = writable("");
</script>

<script lang="ts">
  import { cn } from "$lib/utils";
  import { setContext } from "svelte";

  let {
    value,
    class: className,
    children,
  }: {
    value: string;
    class?: string;
    children: import("svelte").Snippet;
  } = $props();

  setContext("tabs", { value: writable(()=>value), selectedTab });
</script>

<div class={cn("w-full", className)}>
  {@render children()}
</div>