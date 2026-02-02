<script lang="ts">
  import Button from "$lib/components/ui/button/button.svelte";
  import { Mic, Image, Paperclip, Send } from "@lucide/svelte";
  import * as InputGroup from "$lib/components/ui/input-group/index.js";

  let {
    placeholder = "Type your message...",
    disabled = false,
  }: {
    placeholder?: string;
    disabled?: boolean;
  } = $props();

  let messageText = $state("");

  function handleSend() {
    if (messageText.trim()) {
      console.log("Sending:", messageText);
      messageText = "";
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }
</script>

<div class="border-t bg-accent p-4">
  <InputGroup.Root
    data-disabled={disabled}
    class="bg-background/30 flex flex-col gap-2 items-start"
  >
    <!-- Message input -->
    <InputGroup.Textarea
      bind:value={messageText}
      {placeholder}
      {disabled}
      onkeydown={handleKeydown}
      class="max-h-[200px] overflow-y-scroll no-scrollbar"
    />
    <div class="w-full flex items-center justify-between">
      <!-- Leading actions (left group) -->
      <InputGroup.Addon align="block-end">
        <InputGroup.Button
          variant="ghost"
          size="icon-sm"
          disabled
          title="Audio recording"
        >
          <Mic class="h-4 w-4" />
        </InputGroup.Button>

        <InputGroup.Button
          variant="ghost"
          size="icon-sm"
          disabled
          title="Upload file"
        >
          <Paperclip class="h-4 w-4" />
        </InputGroup.Button>

        <InputGroup.Button
          variant="ghost"
          size="icon-sm"
          disabled
          title="Upload image"
        >
          <Image class="h-4 w-4" />
        </InputGroup.Button>
      </InputGroup.Addon>
      <!-- Send button (right aligned) -->
      <InputGroup.Addon align="block-end" class="flex items-center justify-end">
        <InputGroup.Button
          size="icon-sm"
          class="cursor-pointer"
          variant="default"
          onclick={handleSend}
          disabled={disabled || !messageText.trim()}
        >
          <Send class="h-4 w-4" />
          <span class="sr-only">Send</span>
        </InputGroup.Button>
      </InputGroup.Addon>
    </div>
  </InputGroup.Root>
</div>
