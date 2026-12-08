# Security Policy

## 本地处理原则

`network-connection-toolkit` 为纯前端静态工具，不收集、不存储、不上传用户粘贴的 YAML 配置、订阅链接或个人凭证。

## 报告安全问题

如果你在项目中发现潜在安全风险（例如 XSS、依赖漏洞、外部链接劫持或工作流权限过宽等），请：

1. **不要**在公开 Issue 中直接贴出可利用的攻击载荷或包含敏感凭据的复现配置。
2. 优先使用 GitHub 仓库的 **Security → Advisories → Report a vulnerability**（Private Vulnerability Reporting）功能向维护者私密提交。
3. 若仓库尚未启用 Private Vulnerability Reporting，可提交一个仅描述影响范围的脱敏 Issue 请求维护者联系处理。

## 提交内容建议

- 问题所在文件或页面路由（例如 `#/validator`）。
- 最小化脱敏复现步骤。
- 预期行为与实际行为说明。
- 如有修复建议，欢迎一并说明。

## 维护响应

维护者将在合理时间内确认报告、评估影响范围，并在修复后通过 `CHANGELOG.md` 与 GitHub Releases 公开致谢（如报告者同意）。
