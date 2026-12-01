# SilentXx Astro Theme · CHANGELOG

> 仓库：https://github.com/AheheXx1982/silentxx-astro-theme
> 版本规则：**主版本** = 架构/里程碑 · **次版本** = 功能/文档模块 · **修订** = 修复。
> 约定：任何变更 → 升 `VERSION` → 在此登记（日期 · 版本 · 内容 · 验证）。

---

## v1.1.2 · 2026-12-01 · 文档精简与仓库重建

### 变更

- README 中英双版重写「工程」章节：从五个难点收敛为四个，文章目录不再作为主打功能。
- 移除 README 的截图章节与 `docs/screenshots/` 素材；仓库不再携带界面截图。
- 关闭 Issues / Projects，删除 Issue 模板与所有 Issue 入口；参与方式收敛为 PR + 站点联系。
- 仓库重建：重写 Git 历史、删除并重建同名仓库；版本号 1.1.2。
- GitHub About 描述、Topics、Release 同步更新。

### 验证

- `pnpm build`：约 60 页通过（Astro 计数 59–60）。
- 中文/英文首页、文章页、标签页、RSS、Sitemap 正常生成。
- README / docs 内链检查通过；仓库内无截图与 Issue 引用。

---

## v1.1.1 · 2026-11-29 · 移除站点专属页面 + 技术化重写

### 变更

- 删除一组站点专属页面及 README / docs 中的所有公开引用。
- 历史清理：重写提交历史并删除重建同名仓库，以清除旧对象。
- README 中英双版重写「工程」章节：Astro 7 升级、双语内容模型、静态站发布链路、视觉组件。
- `docs/系统矩阵.md` 系统清单从 14 项收敛为 13 项；`docs/SEO.md`、`docs/技术文档.md` 同步去除相关条目。

### 验证

- `pnpm build`：**59 页通过**，6.46 秒（Node 22.23.2 / pnpm 10.18.0）。

---

## v1.1.0 · 2026-11-29 · 文档与可发现性

### 文档

- README 中英双版重写：真实定位（主题零件库，不是零配置模板）、快速开始、配置说明、复用/删除清单、生态矩阵、更新记录、Roadmap、FAQ。
- 新增 `docs/技术文档.md`：架构、i18n、文章目录、SEO、Astro 7 升级记录、踩坑、恢复。
- 新增 `docs/系统矩阵.md`：主题与写作室/阅读台/星云/统计/Companion 的接口与公开/私有边界。
- 新增 `docs/更新记录.md`：版本节点、设计取舍与历史记录。
- 新增 `docs/SEO.md`：GitHub 可发现性审计（真实流量数据）、关键词地图、元数据修复清单。
- 新增 `CONTRIBUTING.md`、`.env.example`。

### 修复

- **统计改为 opt-in**：移除 `astro.config.mjs` 里写死的作者 Umami ID；仅当 `PUBLIC_UMAMI_ID` 存在时加载。fork 不再把访客数据送到 silentxx.com。
- 修正 README 中“已剥离全部私人内容”的不实描述：明确当前仍包含站点专属页，并给出删除清单。

### 元数据（GitHub 侧，不在 git 内）

- Description 改为中文价值主张 + 英文副标题。
- Topics 修正 `tailwandcss` → `tailwindcss`，扩展到 16 个精准 topic。

### 验证

- `pnpm build`：**65 页通过**，约 7.2 秒（Node 22.23.2 / pnpm 10.18.0）。

---

## v1.0.1 · 2026-10-13

- 品牌标语同步：`稳定现金流系统` → `现金流系统与复利实验室`（i18n / 分类 / 页面 / README）。

---

## v1.0.0 · 2026-08-30

- 从生产站 `D:\SilentXx` 脱敏，首次开源。
- 内置 SilentXx SmartToc 文章目录组件。
- 中英双语示例文章 + 双语路由。
- 独立构建验证：62 页通过。

---

## 未发布 / 计划

### v1.2.0

- 抽出 `examples/minimal` 纯主题。
- 移除/迁移站点专属页（课程、工具、交易、个人页）。
- 拆分 `trade` schema 与交易组件。
- 清理 `package.json` 里的 DSA 脚本。
- 提供 `scripts/strip-site.mjs` 迁移脚本。

### v1.3.0

- 主题配置 schema（字体/配色/首页布局）。
- `create-silentxx-theme` CLI。
- 独立主题预览站。

---

_格式参考 [Keep a Changelog](https://keepachangelog.com/)，版本遵循 [SemVer](https://semver.org/)。_
