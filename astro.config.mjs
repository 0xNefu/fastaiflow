import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://fastaiflow.com",
  integrations: [
    tailwind({
      applyBaseStyles: false, // Prevents Tailwind from overriding your custom global CSS
    }),
    react(),
    sitemap(), // Automatically generates sitemap.xml for Google/SEO
  ],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport', // Loads link data as they scroll into view for "instant" clicks
  },
  output: "static", // Ensures maximum speed for a landing page
  compressHTML: true, // Minifies HTML output for better load speeds
});