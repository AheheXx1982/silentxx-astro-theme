# 参与 SilentXx Astro Theme

先说人话：这是一个个人生产主题，不是大厂开源项目。维护带宽有限，但**真实的 bug 与真实的使用场景**会被优先处理。

## 提 Issue 之前

1. 搜一下现有 [Issues](https://github.com/AheheXx1982/silentxx-astro-theme/issues)，避免重复。
2. 确认不是“站点专属页”导致的预期差异——见 README 的「复用指南」。
3. 准备好复现信息：

```text
- Node / pnpm 版本：
- 操作系统：
- 复现步骤：
- 期望行为：
- 实际行为：
- 报错日志 / 截图：
```

## 提 PR

- 先开 Issue 说明场景，避免大改白做。
- 一个 PR 只做一件事；不要顺手格式化整个仓库。
- 改完必须能通过：

```bash
pnpm install
pnpm build
pnpm lint
```

- 新增/修改组件时，说明它属于「主题通用」还是「站点专属」。站点专属的东西默认不进根目录，放 `examples/`。
- 不要提交 `.env`、token、Gist ID、账户信息、真实持仓数据。
- 截图请打码：账户号、clientId、姓名、API Key 一律不能出现。

## 语言

中文、英文都可以。Issue/PR 里用你最舒服的语言，不必强行翻译。

## 授权

提交代码即表示你同意以 MIT 许可证贡献，并确认你有权提交这些代码。

---

_感谢你愿意花时间。有人用，这个主题才会继续长。_
