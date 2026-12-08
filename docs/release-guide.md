# 版本发布指南与 Release 模板（Release Guide）

本项目遵循 [Semantic Versioning 2.0.0](https://semver.org/)（`MAJOR.MINOR.PATCH`）。

## 1. 发布前检查清单

- [ ] `package.json` 与 `src/data/site.ts` 中的版本号已同步更新。
- [ ] `CHANGELOG.md` 已补充本次版本变更记录。
- [ ] 本地运行并通过全部检查：
  ```bash
  npm run typecheck
  npm run lint
  npm run build
  ```
- [ ] 本地运行 `npm run preview` 手动检查核心路由（`#/`、`#/validator`、`#/troubleshoot`、`#/clients`、`#/brand`、`#/faq`、`#/privacy`、`#/disclaimer`）。
- [ ] 确认未提交任何私人邮箱、Token、密码、真实订阅地址或 `.env` 文件。
- [ ] 确认 `src/data/brand.ts` 中未包含虚构数据，且商业推广披露完整。

## 2. 创建 Git Tag 与 GitHub Release（由维护者手动执行）

```bash
git status
git add .
git commit -m "chore(release): prepare v1.0.0"
git tag -a v1.0.0 -m "Release v1.0.0"
```

推送后（仅在维护者确认准备发布时手动执行 `git push origin main --follow-tags`），在 GitHub 仓库的 **Releases → Draft a new release** 中选择对应 Tag 并填写说明。

## 3. GitHub Release Notes 模板

```markdown
## Network Connection Toolkit vX.Y.Z

### Added（新增）
- 简明列出新增的检查规则、排查场景或客户端资料。

### Changed / Improved（优化）
- 列出交互体验、文档或性能改进。

### Fixed（修复）
- 列出已修复的 Bug 与关联 Issue 编号（如 Fixes #12）。

### Privacy & Compatibility Note
- 所有 YAML 配置检查均在浏览器本地完成，不上传配置或订阅内容。
- 语法检查通过不代表一定兼容所有客户端版本，请结合客户端实际日志确认。
```

## 4. GitHub Pages 启用步骤（由维护者手动操作）

仓库已预置 `.github/workflows/deploy-pages.yml`，当你手动推送 `main` 分支后：

1. 打开 GitHub 仓库 → **Settings → Pages**。
2. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
3. 触发一次 `Deploy GitHub Pages` 工作流（或在 Actions 页面手动点击 **Run workflow**）。
4. 部署工作流执行成功后，预计可通过 GitHub Pages 默认项目路径 `https://rayluna147-cmd.github.io/network-connection-toolkit/` 访问（以实际推送并启用 GitHub Pages 后的部署输出为准）。
