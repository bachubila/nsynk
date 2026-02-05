import { type Doc } from "../../convex/_generated/dataModel"
export type Slug = Doc<"slugs">
export type ClipItem = Doc<"clip_items">
export type Stash = Doc<"stashes">

export type StashWithClips = Stash & {
  clips: ClipItem[];
}

export interface Message {
  id: string;
  type: "system" | "user"
  content: string;
  timestamp: Date;
  clipType?: "text" | "image" | "document" | "video" | "audio";
  fileName?: string;
}
