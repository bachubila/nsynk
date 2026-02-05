import type { Doc } from "./_generated/dataModel";

export type Stash = Doc<"stashes">;
export type StashWithSlug = Stash & { slug: string | undefined };
export type Slug = Doc<"slugs">;
export type ClipItem = Doc<"clip_items">;
