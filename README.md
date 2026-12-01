# 🚀 SilentXx Astro Theme

> **一套在生产站上跑了 15 个月、历经多个版本迭代与数百项细节优化的 Astro 7 双语博客主题。**
> 双语内容模型 · 标签知识图谱 · 构建期搜索索引 · 完整 SEO 基础设施
>
> _A battle-tested Astro 7 blog theme, refined through multiple major versions and hundreds of detail-level improvements._

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7.x-ff5d01?logo=astro)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.x-38b2ac?logo=tailwind-css)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Node.js-%E2%89%A522-339933?logo=node.js)](https://nodejs.org/)

[🌍 在线演示](https://silentxx.com) · [📖 English](README_EN.md) · [📚 文档](#-文档索引) · [🧭 更新记录](docs/更新记录.md)

---

## 🔧 工程：四个真实难点，和它们怎么被解决

这不是一套“换皮主题”。下面几件事，放到真实内容站上都不轻松。

### 1. Astro 5.18 → 7.1：一次差点让全站文章 404 的升级

Astro 7 不是改个版本号。内容集合的主键从 `slug` 变成 `id`，`render()` 从 entry 方法变成 `import { render } from 'astro:content'`，`ClientRouter` 的 API 也变了；Tailwind 4.0.x 与 Astro 7 内置的 Vite 8 不兼容。升级时逐项处理了：

- `slug` → `id`：`getSortedPosts` 里统一归一化，否则所有 `/article/<slug>` 直接 404；
- 用官方 `render(entry)`，不手写 markdown-it，保留 rehype 锚点与 Shiki 高亮；
- 移除 `ClientRouter`，修复“URL 不变、刷新回首页、链接失效”；
- Tailwind 升到 4.3.x + `@tailwindcss/vite`；
- `z.enum()` + `default()` 被 schema 拒绝，`lang` 改为 `z.string().optional()`。

结果：约 60 页构建通过，中英文文章、标签、RSS、Sitemap 全量回归。

### 2. 双语是一套内容模型，不是两份拷贝

- 一套 content collection，`lang` 字段分流；`/` 与 `/en/` 共用布局、组件和样式；
- 每页独立 `canonical / OG / Twitter Card / JSON-LD`；RSS 与 Sitemap 双语生成；
- 构建期产出搜索索引，供站内 AI 助手做本地检索；
- 已知缺口：`hreflang` 还没做——需要先有中英路由配对清单，不能把用户指向 404。

### 3. 静态站的“一键发布”链路

写作室把“静态站发布”做成了一条完整链路：

```
Gist 草稿 → GitHub Git Data API 单次原子提交 → Vercel 构建 → commit status 轮询 → 回报发布结果
```

没有数据库、没有 CMS、没有常驻服务；发布仍然是一次 git 提交 + 一次构建。这是“静态站也能有顺手写作后台”的工程解法。

### 4. 视觉层也是工程

亮/暗主题由 CSS 变量驱动；黑胶播放器、力导向标签图谱、移动端抽屉、悬浮工具栏都是独立组件，各自管理状态，不共享全局实例。视觉不是贴图，是组件在真实内容上的渲染结果。

### 工程数据

| 项 | 数值 |
| --- | --- |
| 框架 | Astro 7.1.6 |
| UI / 样式 / 类型 | React 19 · Tailwind CSS 4.3 · TypeScript 5.9 |
| 构建 | 约 60 页 / 约 6–12 秒（Node 22.23.2 · pnpm 10.18） |
| 运行时 AI 依赖 | 0（目录数据为构建期 JSON；ChatWidget 可选） |
| 第三方统计 | opt-in；不配 ID 不加载 |
| 双语路由 | `/` 中文 · `/en/` 英文 |

### 核心技术，与那些容易被忽略的细节

| 层 | 实现 | 关键文件 |
| --- | --- | --- |
| 内容与路由 | Astro content collections + `lang` 字段；`/` 与 `/en/` 共用布局 | `src/content.config.ts`、`astro.config.mjs` |
| 渲染 | `output: 'static'`；`render(entry)`；rehype 锚点 + Shiki 双主题 | `src/pages/article/[...slug].astro` |
| 右侧目录栏 | `HomeSider` 文章页宽度 16rem；内部目录 sticky；有标题走标题树，无标题按段落降级 | `HomeSider.astro`、`SilentXxSmartToc.tsx` |
| 右侧工具栏 | 右下悬浮、按 100px 滚动阈值显隐、可收起；回顶/回底/AI 入口 | `FloatingGroup.astro` |
| 主题切换 | 首屏 inline 检测防闪烁；View Transitions 圆形扩散 | `Layout.astro`、`ThemeToggle.astro` |
| 语言与菜单 | `IntegratedMenu` 聚合语言/主题/字体/音乐；移动端抽屉 | `IntegratedMenu.astro`、`MobileDrawer.astro` |
| 搜索与 SEO | 构建期 `search-index.json`；canonical/OG/JSON-LD/RSS/Sitemap | `src/pages/data/search-index.json.ts`、`SEOHead.astro` |
| 发布链路 | Gist 草稿 → Git Data API 单次提交 → Vercel → commit status | `wrs-api`（独立仓库） |

几个容易被忽略的细节：

- 右侧目录栏在文章页宽度固定 16rem，内部目录 `sticky`，向下滚动时目录跟随；它和正文是两套 DOM，目录不会改写文章结构。
- 右下工具栏按 `scrollY` 的 100px 阈值显隐；回到顶部/滚到底部都做了 300ms 节流，避免连点抖动。
- 工具栏的 AI 按钮不直接持有聊天状态，只派发 `open-ai-chat` 事件；ChatWidget 可以独立替换或关闭。
- 主题切换先读 `localStorage.theme`，没有记录时跟随 `prefers-color-scheme`；切换时用 `startViewTransition` 从按钮位置做圆形扩散，不支持时直接降级。
- 文章锚点保留中文，不会退化成 `heading-0`；短文不强行生成目录，避免侧栏比正文还长。
- 搜索索引是构建期 JSON，运行时零请求；当前只索引中文文章，英文索引是 v1.2 的待办。

更完整的架构、组件分层与实现细节见 [docs/技术文档.md](docs/技术文档.md) 第 2–3 节。

---

## 👀 边界：它现在还不是零配置模板

| | |
| --- | --- |
| ✅ **它是什么** | 一套从日更生产站沉淀下来的 **Astro 主题实现**：布局、组件、双语路由、文章目录、图谱、SEO、RSS/Sitemap 都是真实在跑的代码，不是 demo 拼图。 |
| ✅ **适合谁** | 想把 Astro 博客做得“有细节”的开发者；需要中文排版、双语、长文目录、知识图谱的内容创作者；想二次开发一套内容站底座的人。 |
| ⚠️ **现在还不是** | 一个零配置、`create astro` 式的纯模板。仓库里仍带着作者站点的展示页（课程、工具、交易等），个人品牌配置也是写死的。**直接部署会得到“寂静猎手”的站点，不是你的。** |
| 🎯 **v1.2 要做的** | 把这些站点专属页抽出去，留下一个 `examples/minimal` 纯主题目录；再补一份“删哪些、改哪些”的迁移脚本。在那之前，请按下方「复用指南」手动裁剪。 |

**一句话**：把它当成一套**可以拆的、经过实战检验的主题零件库**，而不是一个开箱即用的成品。这样你会用得很舒服。

---

## 🚀 30 秒跑起来

**环境**：Node.js ≥ 22、pnpm ≥ 10。推荐 Node 24 LTS。

```bash
git clone https://github.com/AheheXx1982/silentxx-astro-theme.git
cd silentxx-astro-theme
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # 静态构建到 dist/
pnpm preview      # 预览构建结果
```

构建验证：**约 60 页（Astro 构建计数 59–60；`dist` 含 404 共 60 个 HTML），约 6–12 秒**（2026-11-29，Node 22.23.2 / pnpm 10.18）。

### 第一次改这 4 个地方

| 文件 | 改什么 |
| --- | --- |
| `src/constants/site-config.ts` | 站名、副标题、作者、域名、导航、社交链接、头像 |
| `src/constants/i18n.ts` | 中英文案、SEO 标题/描述/关键词、首页推荐分类 |
| `src/content/blog/` | 文章（中文根目录，英文放 `en/`） |
| `_config.yml` | 分类名 → 英文路由标识的映射 |

可选：复制 `.env.example` 为 `.env`，按需开启 AI 助手和统计（见下方「环境变量」）。

### 文章 frontmatter

```yaml
---
title: '我的第一篇文章'
slug: 'my-first-post'
description: '一句话摘要，会用于 SEO 与列表卡片。'
date: 2026-11-29
updated: 2026-11-29
tags: ['Astro', '写作']
categories: ['新手入门']
lang: 'zh'
cover: '/img/cover.webp'
---
```

英文文章放到 `src/content/blog/en/`，`lang: 'en'`。分类的中文名到英文路由映射在 `_config.yml`。

### 环境变量

| 变量 | 用途 | 必填 |
| --- | --- | --- |
| `PUBLIC_COMPANION_API` | AI 助手后端地址；不配则 ChatWidget 自动隐藏 | 否 |
| `PUBLIC_UMAMI_ID` | Umami 站点 ID；不配则完全不加载统计脚本 | 否 |
| `PUBLIC_UMAMI_ENDPOINT` | Umami 脚本地址，默认取 `siteConfig.site` | 否 |
| `PUBLIC_UMAMI_HOST` | Umami 上报地址，默认取 `siteConfig.site` | 否 |

> 统计是 **opt-in** 的。从 v1.1.0 起，仓库不再把作者的 Umami ID 硬编码进构建；fork 不会把访客数据送到 silentxx.com。

---

## 🧩 核心能力一览

| 能力 | 实现 | 关键文件 |
| --- | --- | --- |
| 📑 文章目录 | 有标题用标题树；无标题按段落降级 | `src/components/layout/SilentXxSmartToc.tsx` |
| 🌐 中英双语 | Astro i18n 路由 + `lang` 字段 | `astro.config.mjs`、`src/lib/i18n.ts` |
| 🎨 亮暗双主题 | CSS 变量 + Tailwind 4 | `src/styles/` |
| 🌗 无闪烁主题切换 | 首屏 inline 检测 + View Transitions 圆形扩散 | `src/layouts/Layout.astro`、`src/components/theme/ThemeToggle.astro` |
| 🧰 右侧工具栏 | 右下悬浮、滚动显隐、展开收起、回顶/回底/AI 入口 | `src/components/layout/FloatingGroup.astro` |
| 🗺️ 标签知识图谱 | SVG 力导向、缩放/拖拽/呼吸动效 | `src/pages/tags/index.astro` |
| 🔎 搜索索引 | 构建期生成 `/data/search-index.json` | `src/pages/data/search-index.json.ts` |
| 📰 RSS + Sitemap | 中英双语 Feed + 全站 Sitemap | `src/pages/rss.xml.ts`、`src/pages/en/rss.xml.ts`、`src/pages/sitemap-index.xml.ts` |
| 🤖 AI 助手接入位 | ChatWidget + 可选 Companion API | `src/components/companion/ChatWidget.tsx` |
| 🎵 音乐播放器 | 黑胶悬浮播放器、拖拽吸附 | `src/components/music/GlobalMusicPlayer.astro` |
| 🏷️ 分类与标签 | 分类映射 + 标签页 + 共现图 | `src/pages/categories/`、`src/pages/tags/` |
| 📱 响应式 | 移动端抽屉菜单、单列卡片、底部导航 | `src/components/layout/MobileDrawer.astro` |
| 🧱 shadcn/ui | Radix + Tailwind 组件 | `src/components/ui/` |
| 🖼️ 封面系统 | 分类映射 + 首图提取 + 默认池 | `src/lib/cover.ts` |

> 目录组件可以读取 `public/toc-data/<slug>.json`（构建前生成），运行时只做静态读取；也单独发布在 npm：[`silentxx-smart-toc`](https://www.npmjs.com/package/silentxx-smart-toc)。

---

## 🏗️ 项目结构

```text
silentxx-astro-theme/
├── src/
│   ├── components/
│   │   ├── layout/        # Header/Footer/SmartToc/SEOHead/移动抽屉
│   │   ├── post/          # 文章卡片/列表/分页/系列导航
│   │   ├── companion/     # AI 助手 ChatWidget
│   │   ├── music/         # 黑胶播放器
│   │   ├── trading/       # 交易复盘卡（站点专属）
│   │   └── ui/            # shadcn/ui 基础组件
│   ├── constants/         # site-config / i18n / category / router
│   ├── content/blog/      # 文章（en/ 为英文）
│   ├── layouts/           # Layout / TwoColumn / Personal / About
│   ├── lib/               # content / cover / i18n / route / trading
│   ├── pages/             # 路由（主题页 + 站点专属页）
│   └── styles/            # 全局样式与主题变量
├── public/                # 图片、字体、音频、静态脚本
├── docs/                  # 技术文档 / 系统矩阵 / 更新记录 / SEO
├── _config.yml            # 分类映射
├── astro.config.mjs       # Astro 7 配置
└── package.json
```

### 复用指南：哪些能直接拿，哪些要删

| 目录 / 文件 | 状态 | 说明 |
| --- | --- | --- |
| `src/components/layout/`、`src/components/post/`、`src/components/ui/` | ✅ 直接复用 | 主题骨架 |
| `src/components/layout/SilentXxSmartToc.tsx` | ✅ 直接复用 | 文章目录组件，也可用 npm 包 |
| `src/lib/`、`src/styles/`、`src/layouts/` | ✅ 直接复用 | 内容/封面/i18n/布局 |
| `src/pages/article/`、`articles/`、`categories/`、`tags/`、`archives/` | ✅ 直接复用 | 博客核心路由 |
| `src/pages/index.astro`、`about.md`、`blog.astro` | 🟡 改成自己的 | 首页结构与个人介绍 |
| `src/pages/courses/`、`tools/`、`trading-*.astro`、`cashflow-system.astro`、`premium-course.astro`、`greeks-calculator.astro` | 🔴 站点专属 | 期权站点页面，不需要就删 |
| `src/pages/resources/`、`personal/`、`lollipop-demo.astro`、`music.astro`、`illusionary-thoughts.md`、`investment.md` | 🔴 站点专属 | 作者的个人项目/演示页 |
| `src/components/trading/`、`src/content.config.ts` 里的 `trade` schema | 🔴 站点专属 | 交易复盘数据模型 |
| `package.json` 里的 `sync-dsa` / `gen-trades` / `gen-tools` / `war-room` 脚本 | 🔴 站点专属 | 依赖作者本地的 DSA 流水线，主题用户不需要 |

> 这正是 v1.2 要解决的：把 🔴 抽到 `examples/`，让根目录只剩 ✅。

---

## 🌱 生态矩阵：这套主题背后还有什么

主题只是入口。SilentXx 的生产站在它上面长出了一整套内容系统。**下面这些系统不在本仓库里**，列出来是为了让你知道“这套主题可以长到什么程度”，也方便按需取用。

| 系统 | 它做什么 | 与本主题的关系 | 入口 |
| --- | --- | --- | --- |
| **SmartToc** | 文章目录组件 | 主题内置，也独立发 npm | [npm](https://www.npmjs.com/package/silentxx-smart-toc) · [repo](https://github.com/AheheXx1982/silentxx-smart-toc) |
| **写作室** (`wrs-api`) | 云端草稿（GitHub Gist）、Markdown 双栏预览、一键发布到静态站（GitHub API 单次原子提交）、发布状态轮询 | 主题的 `/admin/editor` 对接它；后端是独立 Vercel 项目 | [公开演示 `/studio`](https://silentxx.com/studio)（只读、无 token） |
| **阅读台** | 站内文章逐段批注、阅读进度、书架、与 Obsidian 笔记/图谱联动、AI 整理 | 挂在主题的文章页上；数据走独立 engage API | 私有（管理员） |
| **统一知识图谱** | 一套 ForceGraph 引擎，支持三态鼠标、触屏、放射布局、弹窗 | 主题的 `/tags` 与标签弹窗 | [标签页](https://silentxx.com/tags) |
| **星云 NEBULA / SCORPION** | Canvas 3D 指挥中心：12 星系、转场、BGM、实盘数据映射 | 独立系统，不依赖主题；作为站点的一个入口 | [演示 `/x`](https://silentxx.com/x) |
| **自建统计** | Cloudflare Worker + D1，同源反代 `/stat`，两站分开统计 | 主题布局里一行埋点即可接入 | 私有看板 |
| **AI Companion** | 带长期记忆的站内 AI 助手（Vercel + Gist） | 主题的 ChatWidget 填 `PUBLIC_COMPANION_API` 即启用 | 私有/可替换 |
| **超级终端** | 本地 pywebview 桌面端 + 网页版，持仓/情报/作战室/系统体检 | 与主题共用数据，不是主题的一部分 | 私有 |
| **DSA 情报流** | Python 流水线：观察池 → 技术面 + 期权链 + 新闻 → 评分 → JSON | 主题的交易页卡片消费它的产物 | 私有 |
| **推送桥** | GitHub/Vercel 事件 → Telegram | 与主题无关，但同属站点基础设施 | 私有 |

> **边界**：这个仓库开源的是「主题」。写作室后端、Companion、统计 Worker、DSA、星云都是独立系统，各有自己的仓库/部署/密钥，不随主题一起开源。README 里提到它们，是交代生态，不是承诺 clone 即得。

---

## 🧭 更新记录

按时间整理主题与生产站的关键节点：

| 时间 | 发生了什么 |
| --- | --- |
| 2025-08-29 | 生产站第一行代码（Shoka / 余弦主题血脉） |
| 2026-08-02 | Astro 5.18 → 7.1 大升级（content loader、`id` 替代 `slug`、Tailwind 4） |
| 2026-08-30 | 主题从生产站脱敏，v1.0.0 开源 |
| 2026-10-13 | 品牌标语与分类体系同步 |
| 2026-11-07 | 三区分治：`/admin` 后台、`/private` 私人频道、`/account` 会员中心 |
| 2026-11-09 | 自建统计上线（Cloudflare Worker + D1） |
| 2026-11-12 | GSC 流量基线 + 90 天 Umami 对账 |
| 2026-11-23 | 星云数据计龄改为交易时段口径 |
| 2026-11-24 | 统一图谱引擎 v1.2（放射圆环 / 单击打开） |
| 2026-11-27 | 写作室一键发布链路稳定产出 |
| 2026-11-29 | 阅读台批注 + 主题文档体系 v1.1.0 |
| 2026-12-01 | v1.1.2 文档精简：移除截图章节与 Issue 入口，重写工程章节 |

完整版本、提交号与设计取舍见 **[docs/更新记录.md](docs/更新记录.md)**。

---

## 🗺️ Roadmap

| 版本 | 目标 | 状态 |
| --- | --- | --- |
| **v1.1.0** | 文档体系、SEO 元数据、统计 opt-in、更新记录 | ✅ 2026-11-29 |
| **v1.1.2** | 文档精简：移除截图与 Issue 入口，工程章节重写，仓库重建 | ✅ 2026-12-01 |
| **v1.2.0** | 抽出纯主题：移除站点专属页，提供 `examples/minimal` 与迁移清单 | 🚧 下一步 |
| **v1.3.0** | 配置 schema 化 + `create-silentxx-theme` CLI + 主题选项（字体/配色/首页布局） | 📋 计划 |
| **v2.0.0** | 多语言扩展（日/繁）、CMS 适配层（Notion/Contentful）、主题市场分发 | 💡 想法 |

> Roadmap 表示方向，不构成交付承诺。这个仓库首先服务于作者自己的生产站。

---

## ❓ FAQ

**Q：这是 Astro 几？Node 要多少？**
Astro 7.1.x、React 19、Tailwind CSS 4、TypeScript 5.9。Node ≥ 22，推荐 24 LTS；pnpm 10。

**Q：可以直接 `git clone` 当自己的博客吗？**
可以跑，但会得到作者的品牌、导航和一堆站点专属页。按「复用指南」删改，或者等 v1.2 的 `examples/minimal`。

**Q：运行时需要 AI Key 吗？**
不需要。目录数据是构建期 JSON，运行时只读静态文件；AI 助手是可选的外部后端，不配 `PUBLIC_COMPANION_API` 就自动隐藏。

**Q：双语内容必须一一对应吗？**
不必须。`lang` 字段决定路由；英文可以少一些。但建议成对维护，避免英文站出现中文残留（这个坑我们踩过）。

**Q：必须用 Vercel 吗？**
不。`output: 'static'`，构建产物可以扔到 Netlify、Cloudflare Pages、GitHub Pages 或任何静态托管。Vercel 只是生产站的选择。

**Q：统计和 AI 助手是强制的吗？**
不是。统计不配 `PUBLIC_UMAMI_ID` 就不加载；AI 助手不配 `PUBLIC_COMPANION_API` 就自动隐藏。

**Q：可以商用吗？**
代码 MIT。但 `public/img/` 里的品牌头像/封面、`src/content/blog/` 的示例文字属于 SilentXx，二次分发请替换成自己的素材。详见 [LICENSE](LICENSE) 与下方「授权」。

---

## 📚 文档索引

| 文档 | 内容 |
| --- | --- |
| [docs/技术文档.md](docs/技术文档.md) | 架构、关键实现、Astro 7 升级记录、踩坑、恢复 |
| [docs/系统矩阵.md](docs/系统矩阵.md) | 主题与写作室/阅读台/星云/统计/Companion 的接口与边界 |
| [docs/更新记录.md](docs/更新记录.md) | 版本节点、关键变更与设计取舍 |
| [docs/SEO.md](docs/SEO.md) | GitHub 可发现性审计、关键词地图、站点 SEO 清单 |
| [CHANGELOG.md](CHANGELOG.md) | 发布记录（按版本，简短） |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 参与方式与 PR 规则 |

---

## 🤝 参与

- 这个仓库不设公开 Issue 区（Issues / Projects 已关闭），避免出现长期空置的面板。
- 改动请直接提 PR：一个 PR 做一件事，能通过 `pnpm build` 与 `pnpm lint`。
- 想帮忙抽纯模板：v1.2 的迁移清单在 [docs/技术文档.md](docs/技术文档.md) 第 8 节。
- 其他问题：通过 [silentxx.com](https://silentxx.com) 联系作者。

---

## 🙏 致谢

- [余弦の博客](https://space.cosine.ren/)
- [Hexo Shoka](https://github.com/amehime/hexo-theme-shoka)

---

## 📄 授权

- **代码**：MIT，见 [LICENSE](LICENSE)。
- **示例文章与品牌素材**：`src/content/blog/` 下的示例文字、`public/img/` 中的头像/封面/标识归 SilentXx 所有，仅供演示。二次分发或商用请替换为自己的内容与素材。
- **第三方依赖**：各自遵循其原始许可证。

---

<p align="center">
  <sub>Made with ❤️ by <a href="https://silentxx.com">SilentXx</a> · 2025–2026</sub><br />
  <sub>如果这套组件能让你少改一次布局，这个仓库就值了。</sub>
</p>
