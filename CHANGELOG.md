# SilentXx Astro Theme · CHANGELOG

> 仓库：https://github.com/AheheXx1982/silentxx-astro-theme
> 版本规则：**主版本** = 架构/里程碑 · **次版本** = 功能/文档模块 · **修订** = 修复。
> 约定：任何变更 → 升 `VERSION` → 在此登记（日期 · 版本 · 内容 · 验证）。

---

## v1.1.0 · 2026-11-29 · 文档与可发现性

### 文档

- README 中英双版重写：真实定位（主题零件库，不是零配置模板）、截图、快速开始、配置说明、复用/删除清单、生态矩阵、来时路、Roadmap、FAQ。
- 新增 `docs/技术文档.md`：架构、i18n、SmartToc、SEO、Astro 7 升级记录、踩坑、恢复。
- 新增 `docs/系统矩阵.md`：主题与写作室/阅读台/星云/统计/Companion 的接口与公开/私有边界。
- 新增 `docs/来时路.md`：从 Shoka / 余弦血脉到 v1.1.0 的时间线与设计取舍。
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

- `pnpm build`：**64 页通过**，约 8 秒（Node 24.16.0 / pnpm 10.18.0）。
- 截图来自线上 silentxx.com，无私有数据。
- 文档链接与图片路径本地检查通过。

---

## v1.0.1 · 2026-10-13

- 品牌标语同步：`稳定现金流系统` → `现金流系统与复利实验室`（i18n / 分类 / 页面 / README）。
- 提交：`ff3082e`。

---

## v1.0.0 · 2026-08-30

- 从生产站 `D:\SilentXx` 脱敏，首次开源。
- 内置 SilentXx SmartToc（五级降级链）。
- 中英双语示例文章 + 双语路由。
- 独立构建验证：62 页通过。
- 提交：`071c721`（初始化）、`8fb23a8`（构建验证）、`bf55aa6`（README 第一版）。

---

## 未发布 / 计划

### v1.2.0

- 抽出 `examples/minimal` 纯主题。
- 移除/迁移站点专属页（课程、工具、交易、蛋糕、个人页）。
- 拆分 `trade` schema 与交易组件。
- 清理 `package.json` 里的 DSA 脚本。
- 提供 `scripts/strip-site.mjs` 迁移脚本。

### v1.3.0

- 主题配置 schema（字体/配色/首页布局）。
- `create-silentxx-theme` CLI。
- 独立主题预览站。

---

_格式参考 [Keep a Changelog](https://keepachangelog.com/)，版本遵循 [SemVer](https://semver.org/)。_
