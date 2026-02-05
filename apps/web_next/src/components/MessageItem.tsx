"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { types } from "@nsynk/api";

interface MessageItemProps {
  message: types.Message;
}

export function MessageItem({ message }: MessageItemProps) {
  const isUser = message.type === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row" : "flex-row-reverse"}`}>
      <Avatar className="h-10 w-10">
        <AvatarFallback>{isUser ? "U" : "S"}</AvatarFallback>
      </Avatar>
      <div className="flex-1 space-y-2">
        <div
          className={`flex items-center gap-2 ${isUser ? "" : "flex-row-reverse"}`}
        >
          <span className="text-sm font-medium">
            {isUser ? "You" : "System"}
          </span>
          <Badge variant="secondary" className="text-xs">
            {message.clipType}
          </Badge>
        </div>
        <Card className="p-3">
          <p className="text-sm">{message.content}</p>
        </Card>
        <div
          className={`text-muted-foreground text-xs ${isUser ? "" : "text-right"}`}
        >
          {message.timestamp.toLocaleString()}
        </div>
      </div>
    </div>
  );
}
