# Contributing to Network Connection Toolkit

感谢你关注并愿意参与 `network-connection-toolkit` 的改进！本项目致力于成为一个真正实用、本地运行、透明合规的网络连接诊断与配置检查开源工具箱。

## 可以贡献的方向

1. **YAML 检查规则增强**：补充 Clash / Mihomo 新字段校验、修复误报、优化中文/英文错误提示。
2. **故障排查场景补充**：完善 Windows / macOS / Linux / iOS / Android 常见网络与代理问题的排查步骤与命令行参考。
3. **客户端资料维护**：同步 Clash Verge Rev、Mihomo、v2rayN、v2rayNG、Shadowrocket、Stash、Quantumult X、sing-box 等客户端的官方文档链接与配置变更。
4. **界面与无障碍体验**：提升移动端可读性、键盘导航体验与页面性能。

## 贡献红线（请务必遵守）

- **禁止提交敏感信息**：不要在代码、测试用例、Issue 或 PR 中包含任何真实的订阅地址、节点 IP/域名、密码、UUID、API Token 或私人邮箱。
- **禁止伪造数据**：不要添加虚假的测速结果、虚假用户评价或未经核实的第三方下载链接。
- **保持本地优先**：不要引入将用户配置文件上传至任何远程服务器的逻辑，不要引入第三方追踪分析脚本。
- **尊重单品牌模块规范**：不要将项目改造成多品牌推广列表或广告聚合页。

## 本地开发流程

```bash
npm install
npm run dev
```

提交 PR 前请运行完整检查：

```bash
npm run typecheck
npm run lint
npm run build
```

## 提交规范建议

建议使用简洁清晰的 Conventional Commits 风格，例如：

- `feat(validator): add rule-providers structure validation`
- `fix(troubleshoot): clarify Windows WinHTTP reset command`
- `docs(clients): update Mihomo wiki link`
