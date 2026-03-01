import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";
import { ConvexError } from "convex/values";

const http = httpRouter();

// Device registration for CLI
http.route({
  path: "/api/cli/device/register",
  method: "POST",
  handler: httpAction(async ({ runMutation }, request) => {
    try {
      const { device_id } = await request.json() as {device_id: string}

      const deviceId = await runMutation(api.devices.register_device, {
        device_id: device_id.trim(),
      });

      return new Response(
        JSON.stringify({ success: true, device_id: deviceId }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      let e: string
      if(error instanceof ConvexError){
        e = String(error.data)
      }else if(error instanceof Error){
        e = error.message
      }else{
        e = String(error)
      }
      return new Response(
        JSON.stringify({ success: false, error: e }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

// Check device status for CLI authentication flow
http.route({
  path: "/api/device/:deviceId",
  method: "GET",
  handler: httpAction(async ({ runQuery }, request) => {
    try {
      const url = new URL(request.url);
      const deviceId = url.pathname.split("/").pop();

      if (!deviceId) {
        return new Response(
          JSON.stringify({ error: "Device ID required" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      // Check if device exists
      const device = await runQuery(api.devices.get_device, {
        device_id: deviceId,
      });

      if (!device) {
        return new Response(
          JSON.stringify({ ready: false, device_id: deviceId }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      return new Response(
        JSON.stringify({ ready: true, device_id: deviceId }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      let e: string
      if(error instanceof ConvexError){
        e = String(error.data)
      }else if(error instanceof Error){
        e = error.message
      }else{
        e = String(error)
      }
      return new Response(
        JSON.stringify({ success: false, error: e }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

// Create stash via CLI
http.route({
  path: "/api/cli/stash/create",
  method: "POST",
  handler: httpAction(async ({ runMutation }, request) => {
    try {
      const { device_id, one_time = false } = await request.json();

      const result = await runMutation(api.devices.create_stash, {
        device_id: device_id.trim(),
        one_time,
      });

      return new Response(
        JSON.stringify(result),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      let e: string
      if(error instanceof ConvexError){
        e = String(error.data)
      }else if(error instanceof Error){
        e = error.message
      }else{
        e = String(error)
      }
      return new Response(
        JSON.stringify({ success: false, error: e }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

// Get stash by slug via CLI
http.route({
  path: "/api/cli/stash/:slug",
  method: "GET",
  handler: httpAction(async ({ runQuery }, request) => {
    try {
      const url = new URL(request.url);
      const slug = url.pathname.split("/").pop();
      const deviceId = url.searchParams.get("device_id");

      if (!slug || !deviceId) {
        return new Response(
          JSON.stringify({ error: "Slug and device_id required" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      const result = await runQuery(api.clips.get_by_slug, {
        slug,
        caller_device_id: deviceId,
      });

      return new Response(
        JSON.stringify(result),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {
      let e: string
           if(error instanceof ConvexError){
             e = String(error.data)
           }else if(error instanceof Error){
             e = error.message
           }else{
             e = String(error)
           }
           return new Response(
             JSON.stringify({ success: false, error: e }),
             {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

// List stashes for device via CLI
http.route({
  path: "/api/cli/stashes",
  method: "GET",
  handler: httpAction(async ({ runQuery }, request) => {
    try {
      const url = new URL(request.url);
      const deviceId = url.searchParams.get("device_id");

      if (!deviceId) {
        return new Response(
          JSON.stringify({ error: "device_id required" }),
          {
            status: 400,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      const stashes = await runQuery(api.devices.get_all_stashes_with_slug, {
        device_id: deviceId,
      });

      return new Response(
        JSON.stringify(stashes),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {

      let e: string
           if(error instanceof ConvexError){
             e = String(error.data)
           }else if(error instanceof Error){
             e = error.message
           }else{
             e = String(error)
           }
           return new Response(
             JSON.stringify({ success: false, error: e }),

             {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

// Add clip to stash via CLI
http.route({
  path: "/api/cli/clip/add",
  method: "POST",
  handler: httpAction(async ({ runMutation }, request) => {
    try {
      const { stash_id, clip } = await request.json();

      const result = await runMutation(api.clips.create_clip, {
        stash_id,
        clip,
      });

      return new Response(
        JSON.stringify(result),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (error) {

      let e: string
           if(error instanceof ConvexError){
             e = String(error.data)
           }else if(error instanceof Error){
             e = error.message
           }else{
             e = String(error)
           }
           return new Response(
             JSON.stringify({ success: false, error: e }),
      {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }),
});

export default http;
