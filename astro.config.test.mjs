import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  integrations: [
    starlight({
      title: "Test",
      sidebar: [
        {
          label: "Test",
          items: [
            { label: "Simple Test", slug: "simple-test" },
          ]
        }
      ]
    }),
  ],
});
