"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { types } from "@nsynk/api";

interface MessageItemProps {
  message: types.Message;
}

export function MessageItem({ message }: MessageItemProps) {
  return (
    <div className="ml-auto flex max-w-xl flex-row gap-3">
      <div className="flex-1 space-y-1">
        {/* Message bubble */}
        <Card className="rounded-sm px-4 py-3 shadow-sm">
          <p className="text-sm leading-relaxed">{message.content}</p>
        </Card>

        {/* Timestamp */}
        <div className="text-muted-foreground text-right text-xs">
          {message.timestamp.toLocaleString()}
        </div>
      </div>
    </div>
  );
}
