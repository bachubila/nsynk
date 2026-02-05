import { v, ConvexError } from "convex/values";
import { internalQuery, mutation } from "./_generated/server";
import { generateSlug } from "../lib/hooks/slug";

export const delete_stash_slug_and_clips = mutation({
  args: {
    stash_id: v.id("stashes"),
    caller_device_id: v.string(),
  },
  handler: async (ctx, { stash_id, caller_device_id }) => {
    const caller_device = await ctx.db
      .query("devices")
      .withIndex("by_device", (q) => q.eq("device_id", caller_device_id))
      .first();
    if (!caller_device) throw new ConvexError("DEVICE_NOT_FOUND");
    const stash = await ctx.db.get(stash_id);
    if (!stash) throw new ConvexError("STASH_MISSING");
    if (stash.owner_device_id !== caller_device._id)
      throw new ConvexError("DEVICE_NOT_AUTHORIZED");

    await ctx.db.delete(stash._id);

    const slug = await ctx.db
      .query("slugs")
      .withIndex("by_stash", (q) => q.eq("stash_id", stash._id))
      .first();
    if (slug) await ctx.db.delete(slug._id);

    const clips = await ctx.db
      .query("clip_items")
      .withIndex("by_stash", (q) => q.eq("stash_id", stash._id))
      .collect();

    await Promise.all(clips.map((c) => ctx.db.delete(c._id)));

    return { stash };
  },
});

export const edit_stash_slug = mutation({
  args: {
    stash_id: v.id("stashes"),
    new_slug: v.string(),
  },
  handler: async (ctx, { stash_id, new_slug }) => {
    const stash = await ctx.db.get(stash_id);
    if (!stash) throw new ConvexError("STASH_MISSING");
    const slug = await ctx.db
      .query("slugs")
      .withIndex("by_stash", (q) => q.eq("stash_id", stash._id))
      .first();
    if (!slug) throw new ConvexError("SLUG_NOT_FOUND");

    // ensure new_slug is unique
    const exists = await ctx.db
      .query("slugs")
      .withIndex("by_slug", (q) => q.eq("slug", new_slug))
      .first();
    if (exists) throw new ConvexError("SLUG_ALREADY_EXISTS");

    await ctx.db.patch(slug._id, {
      slug: new_slug,
    });

    return { ...stash, slug: new_slug };
  },
});

export const get_and_attach_slug = internalQuery({
  args: {
    stash_id: v.id("stashes"),
  },
  handler: async (ctx, { stash_id }) => {
    const stash = await ctx.db.get(stash_id);
    if (!stash) throw new ConvexError("STASH_MISSING");
    const slug = await ctx.db
      .query("slugs")
      .withIndex("by_stash", (q) => q.eq("stash_id", stash._id))
      .first();
    if (!slug) throw new ConvexError("SLUG_NOT_FOUND");

    return { ...stash, slug: slug.slug };
  },
});

export const create_new = mutation({
  args: { caller_device_id: v.string(), one_time: v.boolean() },
  handler: async (ctx, args) => {
    console.log("Creating new stash with device: ", args.caller_device_id);
    const stash_id = await ctx.db.insert("stashes", {
      owner_device_id: args.caller_device_id,
      one_time: args.one_time,
    });

    // create a new slug for the stash
    const new_slug = generateSlug();
    await ctx.db.insert("slugs", {
      slug: new_slug,
      stash_id,
    });

    // insert new system clip
    await ctx.db.insert("clip_items", {
      stash_id,
      system_clip: true,
      clip: {
        type: "text",
        content:
          "Welcome to your new stash, it is available at /stash/" + new_slug,
      },
    });
    return { new_slug };
  },
});
