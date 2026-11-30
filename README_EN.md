# 🚀 SilentXx Astro Theme

> **A battle-tested Astro 7 blog theme, refined through multiple major versions and hundreds of detail-level improvements.**
> 5-level Smart TOC · Chinese/English routing · knowledge graph · build-time search index · SEO out of the box

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7.x-ff5d01?logo=astro)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.x-38b2ac?logo=tailwind-css)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Node.js-%E2%89%A522-339933?logo=node.js)](https://nodejs.org/)
[![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[🌍 Live Demo](https://silentxx.com) · [📖 中文](README.md) · [📚 Docs](#-documentation-index) · [🧭 Updates](docs/更新记录.md) · [🐛 Issues](https://github.com/AheheXx1982/silentxx-astro-theme/issues)

![SilentXx Astro Theme — light homepage](docs/screenshots/home-light.webp)

---

## 🔧 Engineering: five hard problems, and how they were solved

This is not a reskinned theme. Each of these is real work on a content site.

### 1. Astro 5.18 → 7.1: an upgrade that almost 404'd every article

Astro 7 is not a version bump. The content collection key changed from `slug` to `id`, `render()` moved to `import { render } from 'astro:content'`, and the `ClientRouter` API changed. Tailwind 4.0.x is incompatible with Astro 7's Vite 8. The upgrade handled:

- `slug` → `id`: normalize in `getSortedPosts`, or every `/article/<slug>` route 404s;
- use the official `render(entry)`, not a hand-rolled markdown-it pipeline, to keep rehype anchors and Shiki highlighting;
- remove `ClientRouter` to fix "URL never changes / refresh returns home / links break";
- move to Tailwind 4.3.x + `@tailwindcss/vite`;
- `z.enum()` + `default()` is rejected by the schema; `lang` becomes `z.string().optional()`.

Result: ~60 pages build cleanly, with Chinese/English articles, tags, RSS, and Sitemap verified.

### 2. A 5-level TOC that works on heading-less articles

Most articles migrated from WeChat, forums, or legacy CMSs have no Markdown heading structure. A conventional TOC component just says "No table of contents." SmartToc falls back through five levels:

```
Heading tree → AI semantic sections → pseudo-heading detection → paragraph navigation → hidden
```

Engineering details:

- Chinese anchors keep Han characters: `[^\w\u4e00-\u9fa5\s-]`, so they never degrade to `heading-0`;
- `scroll` listener + `getBoundingClientRect()` with a 120px viewport offset + accordion tree, without mutating the article DOM;
- pseudo-heading detection has length/count thresholds; paragraph navigation has a minimum character count; short posts do not get a forced TOC;
- AI only generates a `sections[]` JSON at build time: zero runtime requests, zero keys, zero cost.

### 3. Bilingual is one content model, not two copies

- One content collection, routed by a `lang` field; `/` and `/en/` share layouts, components, and styles;
- per-page `canonical / OG / Twitter Card / JSON-LD`; bilingual RSS and Sitemap;
- a build-time search index for the in-site AI assistant;
- known gap: `hreflang` is not implemented yet — it needs a zh/en route-pairing list first, otherwise it points users at 404s.

### 4. One-click publishing for a static site

The writing studio turns static-site publishing into a complete chain:

```
Gist draft → single atomic GitHub Git Data API commit → Vercel build → commit-status polling → result
```

No database, no CMS, no always-on service. Publishing is still one git commit + one build. That is the engineering answer to "a static site can still have a comfortable writing backend."

### 5. The visual layer is engineering too

Light/dark themes are driven by CSS variables; the vinyl player, force-directed tag graph, mobile drawer, and floating dock are separate components. The screenshots are not design mockups — they are those components rendering real content.

### Engineering facts

| Item | Value |
| --- | --- |
| Framework | Astro 7.1.6 |
| UI / styling / types | React 19 · Tailwind CSS 4.3 · TypeScript 5.9 |
| Build | ~60 pages / ~6–12s (Node 22.23.2 · pnpm 10.18) |
| Runtime AI dependency | 0 (SmartToc reads static JSON; ChatWidget is optional) |
| Third-party analytics | opt-in; no ID, no script |
| Bilingual routes | `/` Chinese · `/en/` English |
| Smart TOC | 5 fallback levels |

### Core technology, and the details that are easy to miss

| Layer | Implementation | Key file |
| --- | --- | --- |
| Content & routing | Astro content collections + `lang` field; `/` and `/en/` share layouts | `src/content.config.ts`, `astro.config.mjs` |
| Rendering | `output: 'static'`; `render(entry)`; rehype anchors + dual Shiki themes | `src/pages/article/[...slug].astro` |
| Right TOC rail | `HomeSider` is 16rem wide on article pages; inner TOC is sticky; `SmartToc` has five fallback levels | `HomeSider.astro`, `SilentXxSmartToc.tsx` |
| Right-side toolbar | Bottom-right dock, 100px scroll show/hide, collapsible; top/bottom/AI actions | `FloatingGroup.astro` |
| Theme switching | Inline first-paint check prevents flash; View Transitions circular reveal | `Layout.astro`, `ThemeToggle.astro` |
| Language & menu | `IntegratedMenu` groups language/theme/font/music; mobile drawer | `IntegratedMenu.astro`, `MobileDrawer.astro` |
| Search & SEO | Build-time `search-index.json`; canonical/OG/JSON-LD/RSS/Sitemap | `src/pages/data/search-index.json.ts`, `SEOHead.astro` |
| Publishing | Gist draft → Git Data API atomic commit → Vercel → commit status | `wrs-api` (separate repo) |

A few details that are easy to miss:

- The article TOC rail is 16rem wide, with an inner `sticky` TOC that follows the scroll; it lives in a separate DOM tree and never rewrites the article structure.
- The right-side toolbar (bottom-right dock) uses a 100px `scrollY` threshold; back-to-top and scroll-to-bottom are throttled at 300ms to avoid click jitter.
- The toolbar's AI button does not own chat state; it only dispatches `open-ai-chat`, so ChatWidget can be replaced or removed independently.
- Theme boot reads `localStorage.theme`, falls back to `prefers-color-scheme`, and applies the class before paint; the toggle uses `startViewTransition` from the button position, with a direct fallback.
- Article anchors keep Han characters instead of degrading to `heading-0`; SmartToc computes the active section from scroll position, not DOM order.
- The search index is build-time JSON with zero runtime requests; it currently indexes Chinese posts only, and an English index is a v1.2 TODO.

See [docs/技术文档.md](docs/技术文档.md), sections 2–3, for the full architecture and implementation notes.

---

## 👀 Boundary: it is not a zero-config template yet

| | |
| --- | --- |
| ✅ **What it is** | A real **Astro theme implementation** distilled from a daily-updated production site: layouts, components, bilingual routing, Smart TOC, knowledge graph, SEO, RSS/Sitemap — all shipping code, not a demo collage. |
| ✅ **Who it is for** | Developers who want an Astro blog with real detail; creators who need Chinese typography, bilingual content, long-form TOCs, and a knowledge graph; anyone building a content-site foundation. |
| ⚠️ **What it is not (yet)** | A zero-config, `create astro`-style pure template. The repo still contains the author's site pages (courses, tools, trading, etc.) and hard-coded personal branding. **Deploy it as-is and you get SilentXx's site, not yours.** |
| 🎯 **What v1.2 will do** | Extract those site-specific pages, add an `examples/minimal` directory, and ship a migration checklist. Until then, use the "Reuse guide" below to trim it manually. |

**In one sentence**: treat it as a **disassemblable, battle-tested theme parts bin**, not a finished product. You will enjoy it much more that way.

---

## 🖼️ Screenshots

| Light | Dark |
| --- | --- |
| ![Light](docs/screenshots/home-light.webp) | ![Dark](docs/screenshots/home-dark.webp) |

| Article page + 5-level Smart TOC | Writing studio (ecosystem demo) |
| --- | --- |
| ![Smart TOC](docs/screenshots/article-smart-toc.webp) | ![Writing studio](docs/screenshots/writing-studio.webp) |

<p align="center">
  <img src="docs/screenshots/mobile.webp" width="300" alt="Mobile" />
  <br />
  <sub>Mobile: drawer menu, single-column cards, bottom navigation</sub>
</p>

> Screenshots come from the production site silentxx.com, not a design mock. The writing-studio shot is the public demo at `/studio`; its content stays in your browser.

---

## 🚀 Run it in 30 seconds

**Requirements**: Node.js ≥ 22, pnpm ≥ 10. Node 24 LTS recommended.

```bash
git clone https://github.com/AheheXx1982/silentxx-astro-theme.git
cd silentxx-astro-theme
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # static output in dist/
pnpm preview      # preview the build
```

Verified build: **~60 pages (Astro build count 59–60; `dist` contains 60 HTML files including 404), ~6–12s** (2026-11-29, Node 22.23.2 / pnpm 10.18).

### The first four files to change

| File | What to change |
| --- | --- |
| `src/constants/site-config.ts` | Site name, subtitle, author, domain, navigation, social links, avatar |
| `src/constants/i18n.ts` | Chinese/English copy, SEO title/description/keywords, featured categories |
| `src/content/blog/` | Posts (Chinese at the root, English under `en/`) |
| `_config.yml` | Category name → English route slug |

Optional: copy `.env.example` to `.env` and enable the AI assistant and analytics as needed (see “Environment variables”).

### Post frontmatter

```yaml
---
title: 'My first post'
slug: 'my-first-post'
description: 'One-line summary used for SEO and list cards.'
date: 2026-11-29
updated: 2026-11-29
tags: ['Astro', 'Writing']
categories: ['Getting Started']
lang: 'en'
cover: '/img/cover.webp'
---
```

English posts live under `src/content/blog/en/` with `lang: 'en'`. Category-to-route mapping is in `_config.yml`.

### Environment variables

| Variable | Purpose | Required |
| --- | --- | --- |
| `PUBLIC_COMPANION_API` | AI assistant backend URL; ChatWidget hides itself when unset | No |
| `PUBLIC_UMAMI_ID` | Umami site ID; no script is loaded when unset | No |
| `PUBLIC_UMAMI_ENDPOINT` | Umami script URL; defaults to `siteConfig.site` | No |
| `PUBLIC_UMAMI_HOST` | Umami reporting host; defaults to `siteConfig.site` | No |

> Analytics is **opt-in**. Since v1.1.0 the repo no longer hard-codes the author's Umami ID, so a fork will not send visitor data to silentxx.com.

---

## 🧩 Feature map

| Feature | Implementation | Key file |
| --- | --- | --- |
| 📑 5-level Smart TOC | Heading tree / AI sections / pseudo headings / paragraphs / fallback | `src/components/layout/SilentXxSmartToc.tsx` |
| 🌐 Chinese/English | Astro i18n routing + `lang` field | `astro.config.mjs`, `src/lib/i18n.ts` |
| 🎨 Light/dark themes | CSS variables + Tailwind 4 | `src/styles/` |
| 🌗 Flash-free theme switch | Inline first-paint check + View Transitions circular reveal | `src/layouts/Layout.astro`, `src/components/theme/ThemeToggle.astro` |
| 🧰 Right-side toolbar | Bottom-right dock, scroll show/hide, collapse, top/bottom/AI actions | `src/components/layout/FloatingGroup.astro` |
| 🗺️ Tag knowledge graph | SVG force layout, zoom/pan/breathing animation | `src/pages/tags/index.astro` |
| 🔎 Search index | Build-time `/data/search-index.json` | `src/pages/data/search-index.json.ts` |
| 📰 RSS + Sitemap | Bilingual feeds + full sitemap | `src/pages/rss.xml.ts`, `src/pages/en/rss.xml.ts`, `src/pages/sitemap-index.xml.ts` |
| 🤖 AI assistant slot | ChatWidget + optional Companion API | `src/components/companion/ChatWidget.tsx` |
| 🎵 Music player | Vinyl-style floating player, drag + snap | `src/components/music/GlobalMusicPlayer.astro` |
| 🏷️ Categories & tags | Category map + tag pages + co-occurrence graph | `src/pages/categories/`, `src/pages/tags/` |
| 📱 Responsive | Mobile drawer, single column, bottom nav | `src/components/layout/MobileDrawer.astro` |
| 🧱 shadcn/ui | Radix + Tailwind components | `src/components/ui/` |
| 🖼️ Cover system | Category mapping + first-image extraction + default pool | `src/lib/cover.ts` |

### About the “AI TOC”

SmartToc's AI mode **does not call an LLM in the browser**. It reads static JSON generated at build time:

```json
{
  "sections": [
    { "title": "1. Do the three calculations first", "anchor": "1-do-the-three-calculations-first" },
    { "title": "2. Margin of safety is not 'sell after it drops'", "anchor": "2-margin-of-safety" }
  ]
}
```

Place it at `public/toc-data/<slug>.json`. No API key, no runtime cost, no privacy risk. AI only helps name sections for heading-less articles; rendering stays static.

The component is also published on npm: [`silentxx-smart-toc`](https://www.npmjs.com/package/silentxx-smart-toc) ([standalone repo](https://github.com/AheheXx1982/silentxx-smart-toc)).

```bash
pnpm add silentxx-smart-toc
```

```astro
---
import { SilentXxSmartToc } from 'silentxx-smart-toc';
---
<SilentXxSmartToc client:load />
```

---

## 🏗️ Project structure

```text
silentxx-astro-theme/
├── src/
│   ├── components/
│   │   ├── layout/        # Header/Footer/SmartToc/SEOHead/mobile drawer
│   │   ├── post/          # Post cards/lists/pagination/series nav
│   │   ├── companion/     # AI assistant ChatWidget
│   │   ├── music/         # Vinyl music player
│   │   ├── trading/       # Trade review cards (site-specific)
│   │   └── ui/            # shadcn/ui primitives
│   ├── constants/         # site-config / i18n / category / router
│   ├── content/blog/      # Posts (en/ for English)
│   ├── layouts/           # Layout / TwoColumn / Personal / About
│   ├── lib/               # content / cover / i18n / route / trading
│   ├── pages/             # Routes (theme + site-specific)
│   └── styles/            # Global styles and theme tokens
├── public/                # Images, fonts, audio, static scripts
├── docs/                  # Technical docs / system map / history / SEO
├── _config.yml            # Category mapping
├── astro.config.mjs       # Astro 7 config
└── package.json
```

### Reuse guide: what to keep, what to delete

| Path | Status | Notes |
| --- | --- | --- |
| `src/components/layout/`, `src/components/post/`, `src/components/ui/` | ✅ Reuse | Theme skeleton |
| `src/components/layout/SilentXxSmartToc.tsx` | ✅ Reuse | Or use the npm package |
| `src/lib/`, `src/styles/`, `src/layouts/` | ✅ Reuse | Content/cover/i18n/layout |
| `src/pages/article/`, `articles/`, `categories/`, `tags/`, `archives/` | ✅ Reuse | Core blog routes |
| `src/pages/index.astro`, `about.md`, `blog.astro` | 🟡 Adapt | Homepage and personal intro |
| `src/pages/courses/`, `tools/`, `trading-*.astro`, `cashflow-system.astro`, `premium-course.astro`, `greeks-calculator.astro` | 🔴 Site-specific | Options-site pages; delete if unused |
| `src/pages/resources/`, `personal/`, `lollipop-demo.astro`, `music.astro`, `illusionary-thoughts.md`, `investment.md` | 🔴 Site-specific | Author's projects/demo pages |
| `src/components/trading/`, the `trade` schema in `src/content.config.ts` | 🔴 Site-specific | Trade-review data model |
| `sync-dsa` / `gen-trades` / `gen-tools` / `war-room` scripts in `package.json` | 🔴 Site-specific | Depend on the author's local DSA pipeline |

> That is exactly what v1.2 will fix: move the 🔴 items into `examples/` and leave only ✅ at the root.

---

## 🌱 Ecosystem: what else lives behind this theme

The theme is the entry point. The production site grew a full content system on top of it. **None of the systems below are in this repository.** They are listed so you can see how far this theme can go — and take only what you need.

| System | What it does | Relationship to the theme | Link |
| --- | --- | --- | --- |
| **SmartToc** | 5-level smart table of contents | Built into the theme; also an npm package | [npm](https://www.npmjs.com/package/silentxx-smart-toc) · [repo](https://github.com/AheheXx1982/silentxx-smart-toc) |
| **Writing Studio** (`wrs-api`) | Cloud drafts (GitHub Gist), split-pane Markdown preview, one-click publish to a static site (single atomic GitHub API commit), deploy-status polling | The theme's `/admin/editor` talks to it; the backend is a separate Vercel project | [Public demo `/studio`](https://silentxx.com/studio) (read-only, no token) |
| **Reading Desk** | Paragraph-level annotations on posts, reading progress, bookshelf, Obsidian note/graph links, AI distillation | Mounted on post pages; data goes through a separate engage API | Private (admin) |
| **Unified knowledge graph** | One ForceGraph engine with hover/touch states, radial layout, modal | The theme's `/tags` and tag modal | [Tags](https://silentxx.com/tags) |
| **Nebula / SCORPION** | Canvas 3D command center: 12 galaxies, transitions, BGM, live position mapping | Independent system; one of the site's entrances | [Demo `/x`](https://silentxx.com/x) |
| **First-party analytics** | Cloudflare Worker + D1, same-origin `/stat` proxy, per-site stats | One script tag in the theme layout | Private dashboard |
| **AI Companion** | Site AI assistant with long-term memory (Vercel + Gist) | Set `PUBLIC_COMPANION_API` and ChatWidget turns on | Private/replaceable |
| **Super Terminal** | Local pywebview desktop app + web version: positions, intel, war room, system checks | Shares data with the theme, not part of it | Private |
| **DSA intelligence pipeline** | Python: watchlist → technicals + options chain + news → score → JSON | Trade cards consume its output | Private |
| **Push bridge** | GitHub/Vercel events → Telegram | Unrelated to the theme, but part of the site infrastructure | Private |

> **Boundary**: this repository open-sources the **theme**. The writing-studio backend, Companion, analytics Worker, DSA, and Nebula are separate systems with their own repos, deployments, and secrets. Mentioning them explains the ecosystem; it is not a promise that cloning this repo gives you all of it.

---

## 🧭 Updates

Key milestones in chronological order:

| Date | What happened |
| --- | --- |
| 2025-08-29 | First commit of the production site (Shoka / Cosine lineage) |
| 2026-08-02 | Astro 5.18 → 7.1 upgrade (content loader, `id` replaces `slug`, Tailwind 4) |
| 2026-08-30 | Theme extracted and open-sourced as v1.0.0 |
| 2026-10-13 | Brand tagline and category system synced |
| 2026-11-07 | Three-zone split: `/admin`, `/private`, `/account` |
| 2026-11-09 | First-party analytics goes live (Cloudflare Worker + D1) |
| 2026-11-12 | GSC baseline + 90-day Umami reconciliation |
| 2026-11-23 | Nebula data age switches to market-session semantics |
| 2026-11-24 | Unified graph engine v1.2 (radial ring / single-click open) |
| 2026-11-27 | Writing-studio publish pipeline stabilizes |
| 2026-11-29 | Reading-desk annotations + theme docs v1.1.0 |
| 2026-12-01 | Docs update: core technology, right-side toolbar, iteration narrative |

Full version with commit hashes, pitfalls, and design decisions: **[docs/更新记录.md](docs/更新记录.md)** (Chinese).

---

## 🗺️ Roadmap

| Version | Goal | Status |
| --- | --- | --- |
| **v1.1.0** | Docs, screenshots, SEO metadata, analytics opt-in, update log | ✅ 2026-11-29 |
| **v1.2.0** | Extract a pure theme: remove site-specific pages, add `examples/minimal` and a migration checklist | 🚧 Next |
| **v1.3.0** | Config schema + `create-silentxx-theme` CLI + theme options (fonts/colors/homepage layout) | 📋 Planned |
| **v2.0.0** | More languages (Japanese/Traditional Chinese), CMS adapters (Notion/Contentful), theme-market distribution | 💡 Idea |

Want one of these sooner? Open an [issue](https://github.com/AheheXx1982/silentxx-astro-theme/issues). Real users change priorities.

---

## ❓ FAQ

**Which Astro version? What Node version?**
Astro 7.1.x, React 19, Tailwind CSS 4, TypeScript 5.9. Node ≥ 22, Node 24 LTS recommended; pnpm 10.

**Can I `git clone` it as my own blog?**
It runs, but you get the author's branding, navigation, and a pile of site-specific pages. Follow the reuse guide, or wait for `examples/minimal` in v1.2.

**Does SmartToc call OpenAI/Claude?**
No. AI only participates in offline generation of section-title JSON. Runtime is a static read. No key, no request, no cost.

**Do Chinese and English posts have to match one-to-one?**
No. The `lang` field controls routing; English can be a subset. Pairing them is still recommended to avoid Chinese leaking into the English site (we have hit that bug).

**Is Vercel required?**
No. `output: 'static'`; the build can go to Netlify, Cloudflare Pages, GitHub Pages, or any static host. Vercel is just what the production site uses.

**Are analytics and the AI assistant mandatory?**
No. Without `PUBLIC_UMAMI_ID`, no analytics script loads. Without `PUBLIC_COMPANION_API`, ChatWidget hides.

**Can I use it commercially?**
The code is MIT. Brand assets in `public/img/` and the sample text in `src/content/blog/` belong to SilentXx; replace them before redistributing. See [LICENSE](LICENSE) and “License” below.

---

## 📚 Documentation index

| Document | Contents |
| --- | --- |
| [docs/技术文档.md](docs/技术文档.md) | Architecture, key implementations, Astro 7 upgrade notes, pitfalls, recovery |
| [docs/系统矩阵.md](docs/系统矩阵.md) | Interfaces and boundaries between the theme and the writing studio/reading desk/Nebula/analytics/Companion |
| [docs/更新记录.md](docs/更新记录.md) | Detailed update record: version nodes, key changes, and design decisions, with commit hashes |
| [docs/SEO.md](docs/SEO.md) | GitHub discoverability audit, keyword map, site SEO checklist, distribution plan |
| [CHANGELOG.md](CHANGELOG.md) | Release notes (short, per version) |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to file an issue or PR |

---

## 🤝 Contributing

- Found a bug? Open an [issue](https://github.com/AheheXx1982/silentxx-astro-theme/issues) with reproduction steps, Node/pnpm versions, and a screenshot.
- Want a feature? Open an issue first and describe the use case. This is a personal production theme with limited maintenance bandwidth, but **real use cases** get priority.
- Want to help extract the pure template? The v1.2 migration checklist is in [docs/技术文档.md](docs/技术文档.md), section 8.

---

## 🙏 Credits

- [余弦の博客](https://space.cosine.ren/)
- [Hexo Shoka](https://github.com/amehime/hexo-theme-shoka)

---

## 📄 License

- **Code**: MIT, see [LICENSE](LICENSE).
- **Sample posts and brand assets**: sample text under `src/content/blog/` and the avatar/covers/marks in `public/img/` belong to SilentXx and are for demonstration only. Replace them before redistributing or using commercially.
- **Third-party dependencies**: covered by their own licenses.

---

<p align="center">
  <sub>Made with ❤️ by <a href="https://silentxx.com">SilentXx</a> · 2025–2026</sub><br />
  <sub>If a TOC component saves you from rewriting one article, this repo has paid for itself.</sub>
</p>
