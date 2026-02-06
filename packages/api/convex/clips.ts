import { v, ConvexError } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get_by_slug = query({
  args: {
    slug: v.string(),
    caller_device_id: v.string(),
  },
  handler: async (ctx, args) => {
    const slug = await ctx.db
      .query("slugs")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();

    if (!slug) {
      return {error: "SLUG_NOT_FOUND", res: null}
    }

    const stash = await ctx.db.get(slug.stash_id);
    if (!stash){ return { error: "STASH_MISSING", res: null}}

    const clips = await ctx.db
      .query("clip_items")
      .withIndex("by_stash", (q) => q.eq("stash_id", stash._id))
      .collect();

    const isVisitor = stash.owner_device_id !== args.caller_device_id;

    const res =  { ...stash, slug, clips, isVisitor };
    return {
      error: null,
      res
    }
  },
});

export const delete_stash = mutation({
  args: {
    stash_id: v.id("stashes"),
    slug_id: v.id("slugs"),
    clip_ids: v.array(v.id("clip_items")),
  },
  handler: async (ctx, { stash_id, slug_id, clip_ids }) => {
    await ctx.db.delete(stash_id);
    await ctx.db.delete(slug_id);
    await Promise.all(clip_ids.map((id) => ctx.db.delete(id)));
    return { success: true };
  },
});

export const create_clip = mutation({
  args: {
    stash_id: v.id("stashes"),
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
  },
  handler: async (ctx, { stash_id, clip }) => {
    const stash = await ctx.db.get(stash_id);
    if (!stash) throw new ConvexError("STASH_MISSING");

    const clip_id = await ctx.db.insert("clip_items", {
      stash_id,
      clip,
      system_clip: false
    });

    return { stash, clip_id };
  },
});
