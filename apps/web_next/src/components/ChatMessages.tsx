"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageItem } from "./MessageItem";
import { types } from "@nsynk/api";

interface ChatMessagesProps {
  messages?: types.Message[];
  loading?: boolean;
  emptyMessage?: string;
}

export function ChatMessages({
  messages,
  loading = false,
  emptyMessage = "No messages yet. Start by adding your first clip!",
}: ChatMessagesProps) {
  return (
    <ScrollArea className="flex-1 p-4">
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={`flex gap-3 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-16 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : messages && messages.length > 0 ? (
        <div className="space-y-4">
          {messages.map((message) => (
            <MessageItem key={message.id} message={message} />
          ))}
        </div>
      ) : (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <p className="text-muted-foreground text-lg">{emptyMessage}</p>
        </div>
      )}
    </ScrollArea>
  );
}
