# Network Connection Toolkit

**浏览器本地运行的 Clash / Mihomo YAML 配置检查、跨平台网络故障诊断与代理客户端技术知识门户。**

> Local-first network diagnostics toolkit: Clash / Mihomo YAML configuration validator, dynamic troubleshooting wizard, cross-platform CLI reference, and technical guides — 100% browser-local with zero config upload.

- **在线工具入口**：[https://rayluna147-cmd.github.io/network-connection-toolkit/](https://rayluna147-cmd.github.io/network-connection-toolkit/)
- **网络技术教程中心**：[https://rayluna147-cmd.github.io/network-connection-toolkit/guides/](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/)
- **GitHub 仓库**：[https://github.com/rayluna147-cmd/network-connection-toolkit](https://github.com/rayluna147-cmd/network-connection-toolkit)

![Network Connection Toolkit Preview](./public/assets/social-preview.svg)

---

## 项目特点

- **纯浏览器本地运行**：YAML 解析与结构校验完全在本地浏览器内存中完成，无后端服务器、不上传配置文件、不收集订阅链接或密码。
- **动态分支故障诊断**：按实际故障现象切换独立排查清单，提供 Windows / macOS / Linux 分系统只读诊断命令、预期结果与下一步建议，不伪造实时测速。
- **静态可索引技术专题**：内置 12 篇独立静态网络诊断与配置教程页面，覆盖 Clash / Mihomo 配置、DNS、TUN、端口占用与全平台客户端知识。
- **自有品牌官方透明入口**：独立集中维护自有品牌服务页面（`src/data/brand.ts`），未配置真实资料时保持待配置状态，不虚构价格、套餐或评价。

---

## 核心功能总览

### 1. Clash / Mihomo YAML 配置检查器
- **在线入口**：[`#/validator`](https://rayluna147-cmd.github.io/network-connection-toolkit/#/validator)
- 本地实时检测 YAML 语法错误（精确到行号/列号）、Tab 制表符缩进、端口范围（`1–65535`）、`mode` / `log-level`、`dns` / `tun` 结构、安全基线（`external-controller` / `allow-lan`）、重复节点名、`proxy-groups` 悬空引用以及 `rules` / `MATCH` 顺序。
- 支持载入基础示例、错误示例、一键清空与复制文本检查报告。

### 2. Clash / Mihomo 兼容性检查说明
- 本工具严格区分 **Clash YAML**、**Mihomo YAML** 与 **sing-box JSON**（sing-box JSON 请使用 `sing-box check -c config.json` 校验）。
- **重要边界**：语法与常见结构检查通过，不代表配置一定兼容当前安装的客户端内核版本；请结合目标客户端内核版本与运行日志进一步核验。

### 3. 交互式网络故障排查向导（V2.2 动态分支）
- **在线入口**：[`#/troubleshoot`](https://rayluna147-cmd.github.io/network-connection-toolkit/#/troubleshoot)
- 覆盖 **9 类故障分类、19 个独立现象分支、57 个独立排查步骤**，每个分支独立维护进度条与勾选状态，切换分支自动初始化，不继承其他分支进度。
- 核心场景包含：
  - **客户端无法连接**：A. 所有节点全部超时 / B. 仅部分节点无法连接 / C. 核心启动失败或报错退出。
  - **DNS 诊断功能**：区分全部域名无法解析（网卡残留 DNS / 上游不可达）与 Fake-IP（`198.18.x.x`）应用冲突，提供 `fake-ip-filter` 与缓存清理流程。
  - **TUN 模式故障排查**：区分权限/Service Mode 缺失与 Docker / WSL2 / 公司 VPN 路由表冲突。
  - **导入订阅失败、连接成功无法联网、Windows 系统代理异常、iOS / Android 断流、高延迟与丢包排查**。

### 4. Windows / macOS / Linux 跨平台命令参考
- 所有诊断命令均明确标注适用系统、命令用途、预期结果、异常说明与下一步建议，仅作用户手动执行的只读参考，不自动提权或修改系统时间：
  - **连通性**：Windows `ping -n 4 223.5.5.5` ｜ macOS / Linux `ping -c 4 223.5.5.5`
  - **监听端口**：Windows `netstat -ano | findstr :7890` ｜ macOS `lsof -nP -iTCP:7890 -sTCP:LISTEN` ｜ Linux `ss -ltnp 'sport = :7890'`
  - **时间同步（NTP 与 TLS 区分）**：Windows `w32tm /query /status` ｜ macOS `sntp time.apple.com` ｜ Linux `timedatectl status`（兼容说明与 `chronyc tracking` / `ntpq -p`）
  - **DNS 与路由**：`ipconfig /all` / `scutil --dns` / `resolvectl status`；`route print` / `netstat -rn` / `ip route show`

### 5. 客户端教程与 Mihomo 配置知识
- **客户端资料库**：[`#/clients`](https://rayluna147-cmd.github.io/network-connection-toolkit/#/clients) 收录 **Clash Verge Rev、Mihomo、Clash Meta、v2rayN、v2rayNG、Shadowrocket、Stash、Quantumult X、sing-box** 官方资源与配置差异。
- **精选独立技术专题**：
  - [Clash / Mihomo YAML 配置检查与常见语法错误排障指南](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/clash-mihomo-yaml-validator-guide/)
  - [Clash Verge Rev 配置导入、覆写规则与常见故障排查教程](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/clash-verge-rev-setup-guide/)
  - [Mihomo（原 Clash Meta）YAML 配置文件结构与规则分流详解](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/mihomo-config-structure-guide/)
  - [代理连接失败与 Clash 节点无法连接超时原因深度排查](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/proxy-connection-timeout-troubleshooting/)
  - [DNS 解析异常、工作原理与 Fake-IP 冲突排查完全指南](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/dns-resolution-and-fakeip-guide/)
  - [系统代理与 TUN 模式区别及 TUN 无法连接排障指南](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/tun-mode-vs-system-proxy-guide/)
  - [全部 12 篇网络技术教程索引](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/)

---

## 隐私保护说明

- **不上传用户配置**：所有 YAML 解析在浏览器本地内存执行，零远程 API 上传。
- **不收集订阅与密钥**：不提供订阅转换后端，不采集订阅链接、UUID、Token、密码。
- **不打印敏感日志**：不在控制台输出用户输入配置；示例配置均使用 `example.invalid` 等虚构数据。
- **无第三方追踪脚本**：仅在 `localStorage` 保存非敏感的深浅色主题键 `nct-theme`。
- 详见 [`docs/privacy.md`](./docs/privacy.md) 与 [隐私与安全使用指南](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/privacy-and-local-security-guide/)。

---

## 安装与本地运行教程

### 环境要求
- Node.js >= 18（推荐 22 LTS）
- npm >= 9

### 本地开发与预览

```bash
git clone https://github.com/rayluna147-cmd/network-connection-toolkit.git
cd network-connection-toolkit
npm install
npm run dev
```

### 生成静态 SEO 页面与生产构建

```bash
npm run seo:generate
npm run typecheck
npm run lint
npm run build
npm run preview
```

---

## 常见问题（FAQ）

1. **YAML 检查器会上传我的配置吗？**  
   不会。全部解析与校验在浏览器本地运行，可在浏览器 F12 → Network 面板核验零上传请求。
2. **为什么不直接提供“网页一键测速”？**  
   浏览器沙箱无法直接探测底层代理端口与真实 ICMP 丢包。本项目坚持不伪造测速结果，改以可核验的跨平台本机命令引导排查。
3. **品牌服务页面展示什么？**  
   独立展示本项目维护团队自有网络服务品牌的官方信息（集中维护于 [`src/data/brand.ts`](./src/data/brand.ts)）。尚未填入真实官网资料时保持待配置状态，不虚构任何价格或评价。

---

## 版本更新记录

- **v2.2.0**：新增 12 篇独立静态 SEO 技术教程、静态教程总索引、`sitemap.xml`、`robots.txt`、`404.html`、JSON-LD 结构化数据、Social Preview 封面图、自有品牌集中管理与 5 处自然入口、以及流量与搜索引擎提交指南。
- **v2.1.0**：升级 37 条 Windows / macOS / Linux 分平台只读命令（含 `ss -ltnp 'sport = :7890'`、NTP 与 TLS 严格区分）及双重置按钮语义优化。
- **v2.0.0**：重构网络故障排查向导为 9 类场景、19 个独立现象分支、57 个独立步骤。
- **v1.0.0**：初始发布本地 YAML 检查器、基础故障排查与 9 款客户端资料库。

完整变更日志请参阅 [`CHANGELOG.md`](./CHANGELOG.md)。

---

## 文档导航

- [项目总览](./docs/project-overview.md)
- [SEO 关键词与页面映射矩阵](./docs/seo-keyword-matrix.md)
- [流量统计与 Google / Bing 提交指南](./docs/traffic-measurement.md)
- [GitHub 自然流量运营手册](./docs/github-growth-playbook.md)
- [Social Preview 封面设计说明](./docs/social-preview-guide.md)
- [自有品牌配置说明](./docs/brand-configuration.md) · [待填写资料清单](./docs/brand-information-needed.md)
- [每周维护清单](./docs/weekly-maintenance.md) · [版本发布指南](./docs/release-guide.md) · [许可证状态](./LICENSE-STATUS.md)

---

## 问题反馈与贡献指南

- **问题反馈**：请前往 [GitHub Issues](https://github.com/rayluna147-cmd/network-connection-toolkit/issues) 使用对应的 Bug Report / Feature Request / Client Resource 模板提交反馈。
- **脱敏提醒**：提交 Issue 或 PR 前，请务必移除真实订阅链接、节点域名、密码与 UUID。
- **参与贡献**：请参阅 [`CONTRIBUTING.md`](./CONTRIBUTING.md) 与 [`SECURITY.md`](./SECURITY.md)。
