# SilentXx Astro Theme · CHANGELOG

> 仓库：https://github.com/AheheXx1982/silentxx-astro-theme
> 版本规则：**主版本** = 架构/里程碑 · **次版本** = 功能/文档模块 · **修订** = 修复。
> 约定：任何变更 → 升 `VERSION` → 在此登记（日期 · 版本 · 内容 · 验证）。

---

## 文档增补 · 2026-12-01（未单独发版，随仓库重建进入 main）

### 变更

- README 中英双版标签升级：写入“历经多个版本迭代与数百项细节优化”，英文对应 “multiple major versions and hundreds of detail-level improvements”。
- 新增「核心技术，与那些容易被忽略的细节」：右侧目录栏、右下工具栏、无闪烁主题、语言菜单、搜索索引与发布链路。
- `docs/技术文档.md` 重写：新增核心技术地图、SmartToc 实际滚动实现、HomeSider/SmartToc 右栏、FloatingGroup 工具栏、主题切换、移动端、搜索索引、知识图谱、SEO、可访问性与版本迭代叙事。
- GitHub About 描述更新为：生产站 15 个月 + 多版本迭代/数百项优化 + 五级目录/知识图谱/构建期搜索索引 + battle-tested。
- 致谢收敛为「余弦の博客」「Hexo Shoka」两条文字链接，移除解释性长句与额外技术栈行。
- 校正 README 与文档中的 SmartToc 实现描述：实际是 `scroll` 监听 + `getBoundingClientRect()`（120px 偏移），不是 `IntersectionObserver`。
- 构建数据校正：Astro 计数约 60 页（59–60）；`dist` 含 404 共 60 个 HTML；本机 warm 6.46s / cold 10.75–12.21s。
- 文档标注 `pnpm lint-md` 为占位脚本（未内置 `markdownlint-cli2`），避免用户按文档执行失败。
- 文档结构统一：`docs/更新记录.md` 作为详细更新记录，`CHANGELOG.md` 作为按版本的发布记录；所有公开引用同步。

### 验证

- `pnpm build`：约 60 页通过（Astro 计数 59–60；`dist` 60 个 HTML）。
- 中文/英文首页、文章页、标签页、RSS、Sitemap 均正常生成。
- README / docs 内链路径本地检查通过。

---

## v1.1.1 · 2026-11-29 · 移除站点专属页面 + 技术化重写

### 变更

- **删除一组站点专属页面**（5 个）及 README / docs / Issue 模板中的所有引用。该目录不进入公开主题仓库。
- **历史清理**：用 `git-filter-repo` 重写全部 7 个提交，并删除重建同名仓库以清除旧对象；提交号已变化，`docs/更新记录.md` 与版本表已同步更新。
- **README 中英双版重写「技术实力」章节**：Astro 7 升级、五级 SmartToc、双语内容模型、静态站发布链路、视觉组件；补充工程数据表。
- `docs/系统矩阵.md` 系统清单从 14 项收敛为 13 项；`docs/SEO.md`、`docs/技术文档.md`、`CHANGELOG` 同步去除相关条目。

### 验证

- `pnpm build`：**59 页通过**，6.46 秒（Node 22.23.2 / pnpm 10.18.0）。
- 源码 / 文档 / Issue 模板中相关关键词无命中（排除 `node_modules` / `dist`）。

---

## v1.1.0 · 2026-11-29 · 文档与可发现性

### 文档

- README 中英双版重写：真实定位（主题零件库，不是零配置模板）、截图、快速开始、配置说明、复用/删除清单、生态矩阵、更新记录、Roadmap、FAQ。
- 新增 `docs/技术文档.md`：架构、i18n、SmartToc、SEO、Astro 7 升级记录、踩坑、恢复。
- 新增 `docs/系统矩阵.md`：主题与写作室/阅读台/星云/统计/Companion 的接口与公开/私有边界。
- 新增 `docs/更新记录.md`：版本节点、设计取舍与历史记录。
- 新增 `docs/SEO.md`：GitHub 可发现性审计（真实流量数据）、关键词地图、元数据修复清单、90 天分发计划。
- 新增 `CONTRIBUTING.md`、`.env.example`。

### 修复

- **统计改为 opt-in**：移除 `astro.config.mjs` 里写死的作者 Umami ID；仅当 `PUBLIC_UMAMI_ID` 存在时加载。fork 不再把访客数据送到 silentxx.com。
- 修正 README 中“已剥离全部私人内容”的不实描述：明确当前仍包含站点专属页，并给出删除清单。

### 素材

- 新增 5 张真实截图（亮色/暗色首页、文章页 + SmartToc、移动端、写作室演示），全部 WebP，共约 440KB。

### 元数据（GitHub 侧，不在 git 内）

- Description 改为英文价值主张 + 中文副标题。
- Topics 修正 `tailwandcss` → `tailwindcss`，扩展到 16 个精准 topic。
- 计划：social preview、v1.1.0 Release、template 开关（v1.2 后）。

### 验证

- `pnpm build`：**65 页通过**，约 7.2 秒（Node 22.23.2 / pnpm 10.18.0）。
- 截图来自线上 silentxx.com，无私有数据。
- 文档链接与图片路径本地检查通过。

---

## v1.0.1 · 2026-10-13

- 品牌标语同步：`稳定现金流系统` → `现金流系统与复利实验室`（i18n / 分类 / 页面 / README）。
- 提交：`124a719`。

---

## v1.0.0 · 2026-08-30

- 从生产站 `D:\SilentXx` 脱敏，首次开源。
- 内置 SilentXx SmartToc（五级降级链）。
- 中英双语示例文章 + 双语路由。
- 独立构建验证：62 页通过。
- 提交：`3060798`（初始化）、`4e5873a`（构建验证）、`daf5cba`（README 第一版）。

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
