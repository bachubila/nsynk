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
  const [copyingId, setCopyingId] = useState<string | null>(null);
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
          {/* System message skeleton (left) */}
          <div className="mr-auto max-w-xl">
            <div className="bg-accent space-y-2 rounded p-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="ml-auto h-3 w-1/3" />
            </div>
          </div>

          {/* User message skeletons (right) */}
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="ml-auto max-w-xl">
              <div className="flex items-start gap-2">
                {/* Copy button skeleton */}
                <Skeleton className="h-8 w-8 shrink-0 rounded-md" />

                {/* Message bubble skeleton */}
                <div className="flex-1 space-y-2 rounded border p-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="ml-auto h-3 w-1/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : user_messages.length > 0 ? (
        <div className="mb-3 space-y-4">
          {/* System message (left) */}
          {/*<div className="text-accent-foreground bg-accent mr-auto max-w-xl gap-3 rounded">*/}
          <div className="text-accent-foreground mr-auto max-w-xl flex-1 gap-3 space-y-1 rounded">
            {/* Message bubble */}
            <Card className="bg-accent rounded-sm px-4 py-3 shadow-sm">
              <p className="text-sm leading-relaxed">{system_message}</p>
            </Card>

            {/* Timestamp */}
            <div className="text-muted-foreground text-right text-xs">
              {system_message_timestamp.toLocaleString()}
            </div>
            {/*</div>*/}
          </div>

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
