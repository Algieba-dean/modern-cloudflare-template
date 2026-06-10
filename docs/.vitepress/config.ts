import { defineConfig } from "vitepress";

export default defineConfig({
  title: "modern-cloudflare-template",
  description: "Vite, React, Hono, Biome, TypeScript, and Cloudflare Pages.",
  themeConfig: {
    nav: [
      { text: "Guide", link: "/" },
      { text: "Reference", link: "/reference" },
    ],
    sidebar: [
      { text: "Guide", link: "/" },
      { text: "Reference", link: "/reference" },
    ],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/Algieba-dean/modern-cloudflare-template",
      },
    ],
  },
});
