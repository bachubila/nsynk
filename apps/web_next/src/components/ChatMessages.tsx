"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageItem } from "./MessageItem";
import { types } from "@nsynk/api";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

interface ChatMessagesProps {
  messages: types.Message[];
  loading?: boolean;
  emptyMessage?: string;
  slug: string;
}

export function ChatMessages({
  messages,
  loading = false,
  emptyMessage = "No messages yet. Start by adding your first clip!",
  slug,
}: ChatMessagesProps) {
  const system_message =
    messages.find((m) => m.type === "system")?.content ||
    `Welcome to your stash. It will always be available at ${slug}`;
  const system_message_timestamp =
    messages.find((m) => m.type === "system")?.timestamp || new Date();
  const user_messages = messages.filter((m) => m.type === "user");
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
      ) : user_messages.length > 0 ? (
        <div className="mb-3 space-y-4">
          {/* System message (left) */}
          <div className="text-accent-foreground bg-accent mr-auto max-w-xl gap-3 rounded">
            <div className="flex-1 space-y-2 p-3">
              <p className="text-sm">{system_message}</p>
              <div className="text-muted-foreground text-right text-xs">
                {system_message_timestamp.toLocaleString()}
              </div>
            </div>
          </div>

          {/* User messages (right) */}
          <div className="ml-auto max-w-xl">
            {user_messages.map((message) => (
              <MessageItem key={message.id} message={message} />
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
