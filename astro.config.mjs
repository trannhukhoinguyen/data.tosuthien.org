// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { siteConfig } from './src/config/site.ts';
import AutoImport from 'astro-auto-import';

export default defineConfig({
  site: siteConfig.siteUrl,
  integrations: [
    AutoImport({
      imports: [
        // Hoặc bạn cũng có thể dùng alias (nếu project đã setup alias @/)
        "@/components/ui/SutraFieldset.astro",
        "@/components/ui/DharmaFieldset.astro",
        "@/components/ui/DialogueBubble.astro",
        "@/components/ui/Link2Post.astro",
      ],
    }),
    mdx(),
    sitemap()
  ],
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-default',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
