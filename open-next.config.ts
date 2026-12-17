import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // `npm run build` runs the OpenNext build, so OpenNext must call Next directly
  // instead of `npm run build` (which would loop).
  buildCommand: "npx next build",
};
