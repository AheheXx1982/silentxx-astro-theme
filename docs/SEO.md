# SEO 与可发现性审计

> 审计对象：`AheheXx1982/silentxx-astro-theme`  
> 审计日期：2026-11-29  
> 结论先行：**关键词有问题，但关键词不是主因。主因是“这不是一个能直接用的主题”，其次是“没有任何分发动作”。**

> **2026-12-01 决策更新**：仓库定位为「作品展示 + 可复用零件库」，不是社区项目。Issues / Projects 已关闭；界面截图不再入仓；文章目录不再作为主打卖点。本文保留 2026-11-29 的审计数据与推理，作为决策记录；第 4、6、7 节已按新决策修订。

---

## 1. 现状数据（真实抓取）

| 指标 | 数值 | 说明 |
| --- | --- | --- |
| Stars | **0** | 建仓 3 个月 |
| Forks | **0** | — |
| Watchers | **0** | — |
| Open issues | 0 | 没有讨论，也没有反馈入口 |
| Releases | **0** | 没有版本标签 |
| 创建时间 | 2026-08-30 | — |
| 最近推送 | 2026-10-13 | 审计时已 **47 天**无提交 |
| 近 14 天 Views | **3**（3 uniques） | GitHub Traffic API |
| 近 14 天 Clones | **19**（19 uniques） | 大概率包含脚本/备份/自己，不是真实用户 |
| Referrers | **0** | 没有任何外部来源 |
| Popular path | 仓库首页 3 次 | 没有人点进 README 之外的路径 |
| Topics | `astro`, `markdown`, `tailwandcss` | **拼写错误**，且只有 3 个 |
| Description | “SilentXx，基于[WIP] 余弦の博客重构版…” | 含 `[WIP]`，无英文关键词，像半成品 |
| Template | ❌ 未开启 | 没有 “Use this template” |
| Discussions | ❌ 未开启 | 没有问答入口 |
| README（旧） | 187 行 / 8.4KB | 无截图、无配置说明、无 FAQ |
| 演示内容 | 4 篇示例文章 | 但仓库有 64 个页面 |

**读法**：3 次浏览、0 referrer、0 star，说明它几乎没有进入任何人的视野；19 次 clone 没有转化为 star/fork，说明即便有人拿到，也没有被说服。

---

## 2. 三层诊断

### 2.1 可发现性（约 20%）

| 问题 | 影响 | 修复 |
| --- | --- | --- |
| Description 含 `[WIP]`，且是中文自嘲式家谱 | 搜索 “astro blog theme” 不命中；第一眼像未完成品 | 改成英文价值主张 + 中文副标题 |
| Topic `tailwandcss` 拼写错误 | 进不了 `tailwindcss` 话题页 | 改 `tailwindcss` |
| 只有 3 个 topics | GitHub 搜索与推荐权重低 | 扩到 15–18 个精准 topic |
| 没有 Release | 没有版本信号，无法被 “Astro themes” 列表收录 | 发 v1.1.0 Release |
| 没有社交预览图 | 分享到 Twitter/Telegram/微信时是空白卡 | 上传 1280×640 social preview |
| 47 天无提交 | 活跃度信号弱 | 固定节奏更新（每周至少一次） |
| 未开启 template | 少一个 “Use this template” 入口 | v1.2 抽纯模板后开启 |

### 2.2 可消费性（约 50%，主因）

这是最致命的一层。仓库自称“主题”，但实际是**作者生产站的快照**：

- 64 个页面里，课程、工具、交易、个人页都是站点专属；
- `site-config.ts` 写死“寂静猎手”、silentxx.com、作者导航；
- `astro.config.mjs` 写死作者的 Umami ID（v1.1.0 已改为 opt-in）；
- `package.json` 的 `sync-dsa` / `gen-trades` / `gen-tools` 依赖作者本地的 `../daily_stock_analysis`；
- 只有 4 篇示例文章，但页面数量是 64——clone 下来大量页面是空壳/作者内容；
- 没有“删哪些、改哪些”的清单。

**用户路径推演**：

1. 看到 “Astro Theme” → 点进来；
2. 看到截图/描述还行 → clone；
3. `pnpm dev` → 看到“寂静猎手”的课程/交易页；
4. 不知道自己该删哪些 → 放弃；
5. 不会 star，更不会推荐。

**修复**：v1.2 抽出 `examples/minimal`，根目录只留主题；提供 `strip-site` 脚本与迁移清单。这是从 0 到 1 的一步，优先级高于任何关键词优化。

### 2.3 可信度与分发（约 30%）

- 没有截图：用户无法在 10 秒内判断“好不好看”。
- 没有 release / changelog：无法判断“是否维护”。
- 没有 issue 模板 / CONTRIBUTING：想反馈的人没有入口。
- 没有分发：Astro 官方主题目录、Vercel Templates、awesome-astro、HN/Reddit/V2EX/小红书，一个都没投。
- README 旧版没有“这是什么/不是什么”，预期错位。

---

## 3. 关键词地图

### 3.1 主关键词（英文）

| 关键词 | 竞争 | 用途 |
| --- | --- | --- |
| `Astro blog theme` | 高 | Description、README H1、topics |
| `Astro 7 theme` | 中 | 版本差异化 |
| `Astro i18n blog` | 低 | 双语差异化 |
| `Astro smart TOC` | 极低 | 独占词，最强差异化 |
| `Astro knowledge graph` | 低 | 视觉差异化 |
| `Astro Tailwind blog` | 中 | 技术栈搜索 |

### 3.2 主关键词（中文）

| 关键词 | 用途 |
| --- | --- |
| `Astro 博客主题` | 中文 README、掘金/知乎/小红书标题 |
| `Astro 7 主题` | 版本词 |
| `Astro 双语博客` | 差异化 |
| `Astro 文章目录组件` | SmartToc 导流 |
| `Obsidian 风格知识图谱` | 视觉钩子 |

### 3.3 长尾

- `Astro content collections blog theme`
- `Astro static blog SEO`
- `Astro 中文排版 主题`
- `Astro 文章目录`
- `Astro 迁移 Hexo Shoka`
- `silentxx smart toc`

### 3.4 关键词落点

| 位置 | 放什么 |
| --- | --- |
| Repo name | `silentxx-astro-theme`（已含 astro-theme） |
| Description | 英文主关键词 + 中文一句 |
| Topics | 见下方清单 |
| README H1/H2 | `Astro 7`、`blog theme`、`Smart TOC`、`i18n`、`knowledge graph` |
| `package.json` keywords | npm 搜索用 |
| Release notes | 版本 + 特性关键词 |
| npm README | 反向链接到主题 |
| docs 标题 | 技术长尾 |

**不要**堆砌关键词。GitHub 的搜索会看 README 质量与仓库活跃度，堆词只会显得 spam。

---

## 4. GitHub 元数据修复清单

### 4.1 Description（当前值）

```text
一套在生产站跑了 15 个月、历经多个版本迭代与数百项细节优化的 Astro 7 双语博客主题。含双语内容模型、标签知识图谱、构建期搜索索引与完整 SEO 基础设施。A battle-tested Astro 7 blog theme.
```

> 2026-12-01 起不再在描述里强调目录组件：它是能力之一，不是主题的定位。

### 4.2 Topics（建议 16 个）

```text
astro
astro-theme
astro-blog
blog-theme
tailwindcss
typescript
react
i18n
bilingual
dark-mode
seo
table-of-contents
markdown
static-site
vercel
knowledge-graph
```

### 4.3 其他开关

| 项 | 建议 | 时机 |
| --- | --- | --- |
| Homepage | 保持 `https://silentxx.com` | 立即 |
| Social preview | 不做；仓库不携带截图素材 | — |
| Releases | 每次版本发布时更新 | push 后 |
| Issues | **关闭**：不设公开反馈入口 | 已执行 |
| Projects | **关闭**：没有看板要维护 | 已执行 |
| Discussions | 关闭 | 已执行 |
| Template | 开启 | **v1.2 抽纯模板后** |
| Pinned repos | 在个人主页置顶 theme + smart-toc | 立即 |

### 4.4 Social preview

已放弃。仓库不再维护界面截图，社交预览图会随生产站改版过期；需要看图的人直接访问演示站。

---

## 5. 站点 SEO 现状（silentxx.com）

### 5.1 已具备

| 项 | 状态 | 证据 |
| --- | --- | --- |
| 静态 HTML | ✅ | `output: 'static'` |
| `<html lang>` | ✅ | `zh-CN` / `en` |
| canonical | ✅ | `https://silentxx.com/` |
| OG / Twitter Card | ✅ | `og:image`、`summary_large_image` |
| JSON-LD | ✅ | WebSite / Article / WebApplication |
| RSS | ✅ | `/rss.xml`、`/en/rss.xml` |
| Sitemap | ✅ | `/sitemap-index.xml`，含 lastmod |
| robots.txt | ✅ | 放行公开内容，屏蔽 `/private/`、`/admin/`、`/stat/` |
| 图片 WebP | ✅ | 统一格式 |
| 搜索索引 | ✅ | `/data/search-index.json`（供 ChatWidget） |

### 5.2 缺口（按优先级）

| 优先级 | 缺口 | 影响 | 建议 |
| --- | --- | --- | --- |
| P1 | 无 `hreflang` | 中英页面可能被当成重复内容 | 先做路由配对清单，再输出 alternate |
| P1 | Article 缺 `BreadcrumbList` | 富结果机会少 | 在文章页补面包屑结构化数据 |
| P2 | 分页页 canonical 未验证 | 归档页可能分散权重 | 检查 `/articles/page/2` 的 canonical |
| P2 | 图片 alt 不统一 | 图片搜索与可访问性 | 强制 frontmatter 提供 alt |
| P3 | 无 `Organization`/`Person` sameAs | 实体识别弱 | 补 GitHub/X/知乎等 sameAs |
| P3 | 无 `FAQPage` | 问答富结果 | 教程类文章可加 |

### 5.3 度量

- GSC：曝光、点击、CTR、平均排名（已有基线）。
- 自建统计：PV/UV、来源、落地页（Cloudflare Worker + D1）。
- 对账：Umami 90 天历史 + 自建数据，避免迁移期断层。

---

## 6. 分发计划

### 6.1 第一波（v1.1.0 完成后）

- [ ] GitHub：修 description/topics、发 Release、置顶。
- [ ] Astro 官方主题目录提交（https://astro.build/themes/）。
- [ ] Vercel Templates 提交。
- [ ] `awesome-astro` / `awesome-static-generators` PR。
- [ ] npm `silentxx-smart-toc` README 反向链接主题。

### 6.2 第二波（v1.2 纯模板完成后）

- [ ] Hacker News `Show HN: A practical article TOC for Astro blogs`
- [ ] Reddit `r/astrojs` / `r/webdev`（先读版规，别硬广）
- [ ] V2EX `/go/create` 或 `/go/share`
- [ ] 小红书 / B 站：30 秒演示“没有标题的文章也能生成目录”
- [ ] 掘金 / 知乎：技术长文《Astro 7 升级踩坑》《文章目录是怎么设计的》
- [ ] 少数派：如果主题的视觉与工作流足够完整

### 6.3 内容营销选题

1. **《给没有标题的文章做一个目录》**——文章目录组件的设计过程，最容易出圈。
2. **《Astro 5 → 7：一次差点把所有文章搞 404 的升级》**——技术可信度。
3. **《我为什么把博客主题开源，却不开心》**——真实数据（0 star）与反思，适合小红书/少数派。
4. **《一个静态博客的 SEO 基础设施清单》**——可复用清单，引流到主题。

---

## 7. 90 天计划

| 阶段 | 目标 | 关键动作 | 验收 |
| --- | --- | --- | --- |
| 第 1 周 | 止血 | 元数据、README、Release、docs | 仓库首页可信；搜索能命中 |
| 第 2–4 周 | 可用 | v1.2 `examples/minimal` + 迁移脚本 | 陌生人 10 分钟改成自己的 |
| 第 5–6 周 | 分发 | 官方目录、awesome 列表、2 篇技术文 | 首批外部 referrer |
| 第 7–12 周 | 迭代 | 补 CI、补 demo、把复用流程做顺 | 20+ stars、npm 周下载有增长 |

**不要做的事**：

- 不买 star、不互刷。
- 不在没抽纯模板前投 awesome 列表（会被当成垃圾）。
- 不承诺“零配置”——现在的真实状态是“可拆解”，不是“零配置”。
- 不为了关键词牺牲可读性。

---

## 8. 结论

**关键词缺失是真的，但只占两成。** 真正拦住用户的是：

1. 它不是一个能直接改成自己的主题（50%）；
2. 没有任何分发与维护信号（30%）；
3. 关键词与首屏信息没接住搜索意图（20%）。

v1.1.0 已经修了第 3 层和第 2 层的一部分（README、文档、opt-in 统计）。**第 1 层要靠 v1.2 的纯模板抽取**——那才是从 0 到 1 的动作。在那之前，任何“优化关键词”的努力，天花板都很低。

---

_相关文档：[技术文档](技术文档.md) · [系统矩阵](系统矩阵.md) · [更新记录](更新记录.md)_
