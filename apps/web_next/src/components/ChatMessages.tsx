"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageItem } from "./MessageItem";
import { types } from "@nsynk/api";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Copy, CopyCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { LoadingPage } from "./loading_page";

interface ChatMessagesProps {
  messages: types.Message[];
  loading?: boolean;
  emptyMessage?: string;
  showSystemMessage?: boolean;
}

export function ChatMessages({
  messages,
  loading = false,
  emptyMessage = "No messages yet. Start by adding your first clip!",
}: ChatMessagesProps) {
  const [copyingId, setCopyingId] = useState<string | null>(null);
  const user_messages = messages;
  return (
    <ScrollArea className="flex-1 p-4">
      {loading ? (
        <div className="space-y-4">
          <LoadingPage />
        </div>
      ) : user_messages.length > 0 ? (
        <div className="mb-3 space-y-4">
          <div className="ml-auto max-w-xl space-y-2">
            {user_messages.map((message) => (
              <div key={message.id} className="flex items-start gap-2">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    setCopyingId(message.id);

                    navigator.clipboard
                      .writeText(message.content)
                      .then(() => {
                        toast.success("Copied to clipboard!");
                      })
                      .catch(() => {
                        toast.error("Failed to copy to clipboard!");
                      })
                      .finally(() => {
                        setTimeout(() => {
                          setCopyingId(null);
                        }, 1000);
                      });
                  }}
                  className="h-8 w-8 shrink-0 cursor-pointer"
                >
                  {copyingId === message.id ? (
                    <CopyCheck className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>

                <div className="flex-1">
                  <MessageItem message={message} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="text-muted-foreground text-lg">{emptyMessage}</p>
        </div>
      )}
    </ScrollArea>
  );
}
