# GitHub 自然流量增长与运营手册（GitHub Growth Playbook）

本手册面向个人 GitHub 账号下的 `network-connection-toolkit` 仓库，目标是通过持续交付真实可用的开源诊断工具与高质量技术文档，提升仓库在 GitHub 平台内部的自然搜索发现、Star、Fork、Watch、Issue 与 Discussion 互动，并合规承接单一品牌展示。

> **合规原则声明**：本手册严禁购买/伪造 Star、刷量机器人、群发垃圾 Issue/PR/评论、冒充第三方中立评测或隐藏商业推广关系，且不承诺任何固定的 Star 数量或搜索排名。

---

## 一、GitHub 平台发现机制优化

### 1. 仓库命名与 Description

- **仓库名分析**：`network-connection-toolkit` 语义清晰、中性、面向工具场景，自然包含 `network`、`connection`、`toolkit` 核心检索词，避免营销化词根导致开发者反感或触发滥用审查。
- **推荐仓库 Description（建议英文为主 + 精准关键词，控制在 160 字符内）**：
  - 方案 A（英文通用，覆盖全球 GitHub 搜索）：
    `Local-first network diagnostics toolkit: Clash/Mihomo YAML validator, interactive proxy troubleshooting wizard & client reference.`
  - 方案 B（中英双语，兼顾中文开发者检索）：
    `Local-first network diagnostics toolkit | 浏览器本地 Clash/Mihomo YAML 配置检查、网络故障排查与客户端资料库`

### 2. 推荐 GitHub Topics 配置清单（最多可设 20 个，建议精选 12–15 个）

```text
network-tools
network-diagnostics
network-troubleshooting
network-configuration
clash
mihomo
yaml-validator
proxy-troubleshooting
windows-network
android-network
ios-network
shadowrocket
v2rayn
sing-box
typescript
```

### 3. README 首屏优化要点

- 首屏 3 屏内完成：一句话定位（中英双语）+ 工作台结构预览图 + 核心功能清单 + 4 行本地启动命令。
- 关键词自然融入功能描述，避免底部堆砌无意义标签。
- 明确“浏览器本地运行、不上传配置”的隐私承诺，降低开发者试用门槛。

---

## 二、持续更新与平台活跃度体系

### 1. Releases 节奏与价值

- 每完成一次有实质价值的工具更新（例如新增 YAML 校验规则、补充新的排障分支、同步主流客户端兼容变更），发布一个语义化版本 Release（如 `v1.0.0`、`v1.1.0`）。
- 每次 Release 同步更新 `CHANGELOG.md`，并在 Release Notes 中用简明条目说明 **Added / Fixed / Docs**。

### 2. Issues 与 Discussions 运营

- **Issues**：启用仓库自带的 3 个模板（Bug Report、Feature Request、Client Resource Update），对真实用户提交的排障问题或误报在 48 小时内响应并打标签（`bug`、`enhancement`、`documentation`、`good first issue`）。
- **Discussions（建议在仓库 Settings 中手动开启）**：
  - 开设 `Q&A`（配置报错互助，提醒脱敏）、`Ideas`（新规则与排障场景征集）、`Announcements`（版本发布公告）。
  - 将高频高质量问答定期沉淀回 `src/tools/troubleshooting/scenarios.ts` 与 `#/faq`。

### 3. Fork 与真实贡献引导

- 在 `CONTRIBUTING.md` 中清晰列出低门槛贡献点（补充排障命令、修正文档链接、新增 YAML 字段规则）。
- 为合适的改进点标注 `good first issue` 与 `help wanted`，欢迎开发者真实提 PR，并在 `CHANGELOG.md` 中致谢贡献者。

### 4. 外部开发者社区的合规分享

- 仅在真正与主题相关的技术社区（如 V2EX 分享创造节点、GitHub Discussions 相关生态讨论区、个人技术笔记或开发者论坛）介绍工具的**本地诊断能力与开源实现**。
- 分享时坚持：
  1. 以解决实际配置排障问题为核心，不发硬广。
  2. 若提及仓库内的单品牌服务入口，保持坦诚透明，不伪装路人推荐。
  3. 严格遵守目标社区版规，不重复刷屏。

---

## 三、月度项目更新计划模板

| 周期 | 重点交付内容 | 对应模块 |
| --- | --- | --- |
| 第 1 个月 | 发布 `v1.0.0` 基础版；配置仓库 Description、Topics 与 GitHub Pages；核对并完善单品牌真实资料 | 全仓 + `src/data/brand.ts` |
| 第 2 个月 | 增强 YAML 检查器（如 `rule-providers`、`sniffer`、常见 TLS 字段校验）；根据首批 Issue 修正误报 | `src/tools/yaml-validator/` |
| 第 3 个月 | 扩充排障向导的 macOS / Linux 命令参考；同步 Mihomo / sing-box / Clash Verge Rev 最新文档变更 | `src/tools/troubleshooting/`、`src/data/clients.ts` |
| 持续迭代 | 每月至少 1 次依赖安全检查 + 客户端链接巡检 + 1 次有实质内容的 Minor/Patch Release | 仓库日常维护 |

---

## 四、真实用户反馈整理流程

1. **收集**：汇总来自 GitHub Issues、Discussions 与 PR 的问题与建议。
2. **脱敏审查**：若发现用户不慎贴出真实订阅或凭据，立即提醒用户编辑删除并重置凭据。
3. **分类**：归类为 `YAML 校验规则`、`故障排查案例`、`客户端资料`、`UI/体验` 四类。
4. **排期与回写**：优先修复误报与断链；将高频共性问题合并进下一次 Release，并在对应 Issue 中关联 Commit/PR 后关闭。

---

## 五、指标记录表与 GitHub Insights Traffic 说明

### 1. GitHub Insights → Traffic 查看方式与统计限制

- **查看路径**：进入 GitHub 仓库 → 顶部 **Insights** → 左侧 **Traffic**。
- **核心指标**：
  - `Git clones`（总克隆次数与独立克隆者）
  - `Visitors`（总浏览量 Views 与独立访客 Unique visitors）
  - `Referring sites`（外部引流来源域名）
  - `Popular content`（仓库内访问量最高的文件路径）
- **重要统计限制（必须了解）**：
  1. **仅保留最近 14 天数据**：GitHub 默认只展示滚动 14 天窗口，过期数据不会永久保存在页面中，因此**必须每周手动记录归档**。
  2. **无精确漏斗归因**：GitHub Traffic 不提供单个用户的点击路径，也不统计外部 GitHub Pages 页面内的按钮点击（如未接入第三方统计）。
  3. **存在爬虫与自动化噪音**：部分 Clones / Views 可能来自镜像站或 CI 扫描，应结合 `Unique visitors`、`Stars`、`Issues` 等指标综合判断真实活跃度。

### 2. 周度指标追踪记录表（建议每周末手动更新）

| 记录日期 | Stars | Forks | Watchers | Open/Closed Issues | 14天 Views / Unique | 14天 Clones / Unique | 本周关键更新 / 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | 0 | 0 | 0 | 0 / 0 | - / - | - / - | 初始化 v1.0.0 |
| YYYY-MM-DD | | | | | | | |
