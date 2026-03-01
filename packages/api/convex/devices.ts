import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";
import { generateSlug } from "../lib/hooks/slug";

export const register_device = mutation({
  args: { device_id: v.string() },
  handler: async (ctx, { device_id }) => {
    const exists = await ctx.db
      .query("devices")
      .withIndex("by_device", (q) => q.eq("device_id", device_id))
      .first();
    if (exists) return exists.device_id;

    await ctx.db.insert("devices", {
      device_id,
    });
    return device_id;
  },
});

export const create_stash = mutation({
  args: {
    device_id: v.string(),
    one_time: v.boolean(),
  },
  handler: async (ctx, args) => {
    await ctx.runMutation(api.devices.register_device, {
      device_id: args.device_id.trim(),
    });
    const slug = generateSlug();

    const stash_id = await ctx.db
      .insert("stashes", {
        owner_device_id: args.device_id.trim(),
        one_time: args.one_time,
      })
      .then(async (s) => {
        await ctx.db.insert("slugs", {
          slug,
          stash_id: s,
        });
        return s;
      });

    return { stash_id, slug };
  },
});

export const get_device = query({
  args: {
    device_id: v.string(),
  },
  handler: async (ctx, { device_id }) => {
    const device = await ctx.db
      .query("devices")
      .withIndex("by_device", (q) => q.eq("device_id", device_id))
      .first();
    return device;
  },
});

export const get_all_stashes_with_slug = query({
  args: {
    device_id: v.string(),
  },
  handler: async (ctx, { device_id }) => {
    const stashes = await ctx.db
      .query("stashes")
      .withIndex("by_owner", (q) => q.eq("owner_device_id", device_id))
      .collect()
      .then((stashes) =>
        Promise.all(
          stashes.map(async (stash) => {
            const slug = await ctx.db
              .query("slugs")
              .withIndex("by_stash", (q) => q.eq("stash_id", stash._id))
              .first();
            return { ...stash, slug: slug?.slug || "No Slug" };
          }),
        ),
      );

    return stashes;
  },
});
