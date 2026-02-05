"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Mic, Image, Paperclip, Send } from "lucide-react";

interface ChatInputProps {
  placeholder?: string;
  disabled?: boolean;
  onSend?: (message: string) => void;
}

export function ChatInput({
  placeholder = "Type your message...",
  disabled = false,
  onSend,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSend() {
    if (message.trim() && onSend) {
      onSend(message);
      setMessage("");
    }
  }

  function handleKeydown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="border-t bg-accent p-4">
      <div className="flex flex-col gap-2 items-start bg-background/30 rounded-lg p-3">
        {/* Message input */}
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          onKeyDown={handleKeydown}
          className="min-h-[60px] max-h-[200px] resize-none border-none bg-transparent focus-visible:ring-0 p-0"
        />
        
        <div className="w-full flex items-center justify-between">
          {/* Leading actions (left group) */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              disabled
              title="Audio recording"
            >
              <Mic className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              disabled
              title="Upload file"
            >
              <Paperclip className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              disabled
              title="Upload image"
            >
              <Image className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Send button (right aligned) */}
          <Button
            size="icon-sm"
            className="cursor-pointer"
            variant="default"
            onClick={handleSend}
            disabled={disabled || !message.trim()}
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </div>
      </div>
    </div>
  );
}