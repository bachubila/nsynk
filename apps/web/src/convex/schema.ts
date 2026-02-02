import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  devices: defineTable({
    device_id: v.string(), // hash(publicKey)
  }).index("by_device", ["device_id"]),

  stashes: defineTable({
    owner_device_id: v.string(),
    one_time: v.boolean(),
  }).index("by_owner", ["owner_device_id"]),

  slugs: defineTable({
    slug: v.string(),
    stash_id: v.id("stashes"),
  })
    .index("by_slug", ["slug"])
    .index("by_stash", ["stash_id"]),

  clip_items: defineTable({
    stash_id: v.id("stashes"),
    system_clip: v.optional(v.boolean()),
    clip: v.union(
      v.object({
        type: v.literal("text"),
        content: v.string(),
      }),
      v.object({
        type: v.union(
          v.literal("image"),
          v.literal("document"),
          v.literal("video"),
          v.literal("audio"),
        ),
        file_size_bytes: v.number(),
        file_hash: v.string(),
        file_name: v.string(),
        file_url: v.string(),
        file_key: v.string(),
      }),
    ),
  }).index("by_stash", ["stash_id"]),
});
