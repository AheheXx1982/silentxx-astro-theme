import react from '@astrojs/react';
import { siteConfig } from './src/constants/site-config';
import icon from 'astro-icon';
import { defineConfig } from 'astro/config';
import svgr from 'vite-plugin-svgr';
import umami from '@yeskunall/astro-umami';
import tailwindcss from '@tailwindcss/vite';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

// https://astro.build/config
const umamiId = process.env.PUBLIC_UMAMI_ID;

export default defineConfig({
  site: siteConfig.site,
  i18n: {
    defaultLocale: 'zh',
    locales: ['zh', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  markdown: {
    // Enable GitHub Flavored Markdown
    gfm: true,
    // Configure rehype plugins for automatic heading IDs and anchor links
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'append',
          properties: {
            className: ['anchor-link'],
          },
        },
      ],
    ],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  integrations: [
    react(),
    icon({
      include: {
        gg: ['*'],
        'fa6-regular': ['*'],
        'fa6-solid': ['*'],
        ri: ['*'],
      },
    }),
    // Umami is opt-in: no PUBLIC_UMAMI_ID -> no analytics script at all.
    // This prevents a fork from sending visitor data to the author's instance.
    ...(umamiId
      ? [
          umami({
            id: umamiId,
            endpointUrl: process.env.PUBLIC_UMAMI_ENDPOINT || siteConfig.site,
            hostUrl: process.env.PUBLIC_UMAMI_HOST || siteConfig.site,
          }),
        ]
      : []),
  ],
  devToolbar: {
    enabled: true,
  },
  vite: {
    plugins: [svgr(), tailwindcss()],
  },
  trailingSlash: 'never',
  output: 'static',
});