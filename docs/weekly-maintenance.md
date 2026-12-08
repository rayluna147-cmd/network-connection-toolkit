# 每周维护检查清单（Weekly Maintenance Checklist）

建议每周固定抽出 20–30 分钟执行以下检查，保持仓库健康度、文档时效性与数据连续性。

## 1. 数据归档（防止 14 天数据过期）
- [ ] 打开 GitHub 仓库 `Insights → Traffic`，将 `Views / Unique visitors`、`Clones / Unique cloners`、`Referring sites` 与当前 `Stars / Forks / Watchers` 记录到 `docs/github-growth-playbook.md` 的追踪表中。

## 2. 社区互动与安全巡检
- [ ] 检查新提交的 GitHub Issues、Discussions 与 PR，及时回复并打标签。
- [ ] 核查公开 Issue 中是否存在用户误贴的敏感订阅链接或密钥，如有则立即提醒脱敏。
- [ ] 检查仓库 `Security → Dependabot alerts`（如已开启），及时处理高危依赖告警。

## 3. 内容与链接有效性检查
- [ ] 抽查 `src/data/clients.ts` 中的客户端官方文档或仓库链接是否仍可正常访问、客户端状态有无变更。
- [ ] 若已配置 `src/data/brand.ts`，核对品牌官网、推广链接、套餐信息与 `lastVerifiedAt` 是否仍然准确；若信息已失效，及时更新或置空以避免误导。

## 4. 代码与构建健康度
- [ ] 本地执行 `npm run typecheck && npm run lint && npm run build`，确认主分支始终处于可构建状态。
- [ ] 汇总本周修复或新增的改进点，准备下一个版本 Release 草案。
