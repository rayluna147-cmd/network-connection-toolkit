# Network Connection Toolkit

**浏览器本地运行的 Clash / Mihomo YAML 配置检查、跨平台网络故障诊断与代理客户端技术知识门户。**

> **Local-first network diagnostics toolkit** — Browser-local Clash / Mihomo YAML validator, dynamic proxy troubleshooting wizard, cross-platform CLI reference (Windows / macOS / Linux), client configuration library, and 14 standalone technical guides. Zero upload, zero tracking.

- **在线体验入口**：[https://rayluna147-cmd.github.io/network-connection-toolkit/](https://rayluna147-cmd.github.io/network-connection-toolkit/)
- **网络技术教程中心（14 篇专题）**：[https://rayluna147-cmd.github.io/network-connection-toolkit/guides/](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/)
- **GitHub 仓库**：[https://github.com/rayluna147-cmd/network-connection-toolkit](https://github.com/rayluna147-cmd/network-connection-toolkit)

![Network Connection Toolkit Social Preview](./public/assets/social-preview.png)

---

## 核心功能 / Key Features

1. **Clash / Mihomo YAML 本地配置检查器（[`#/validator`](https://rayluna147-cmd.github.io/network-connection-toolkit/#/validator)）**
   - 纯浏览器本地解析 YAML 语法（精确行/列定位）、Tab 缩进、端口范围（`1–65535`）、`mode` / `log-level`、`dns` / `tun` 结构、安全基线（`external-controller` / `allow-lan`）、重复节点名、`proxy-groups` 引用完整性及 `rules` / `MATCH` 顺序。
   - 严格区分 **Clash YAML**、**Mihomo YAML** 与 **sing-box JSON**（sing-box 请使用 `sing-box check -c config.json`），明确提示语法检查通过不等于兼容所有客户端内核版本。
2. **动态分支网络故障排查向导（[`#/troubleshoot`](https://rayluna147-cmd.github.io/network-connection-toolkit/#/troubleshoot)）**
   - 覆盖 **9 类故障场景、19 个独立现象分支、57 个独立步骤**，涵盖全部节点超时、部分节点失效、核心启动失败、导入订阅失败、DNS 解析与 Fake-IP 冲突、TUN 虚拟网卡冲突、Windows 系统代理异常、iOS/Android 断流与高延迟丢包。
   - 内置 **37 条分平台只读诊断命令**（Windows `ping -n` / `netstat -ano` / `w32tm /query /status`，macOS `ping -c` / `lsof` / `sntp` / `scutil --dns`，Linux `ss -ltnp 'sport = :7890'` / `ip route` / `timedatectl status`），不伪造实时测速。
3. **跨平台客户端配置资料库（[`#/clients`](https://rayluna147-cmd.github.io/network-connection-toolkit/#/clients)）**
   - 收录 **Clash Verge Rev、Mihomo、Clash Meta、FlClash、v2rayN、v2rayNG、Shadowrocket、Stash、Quantumult X、sing-box** 共 10 款主流客户端与内核，仅链接经核实的官方仓库、文档站或应用商店。
4. **独立静态网络技术教程矩阵（[`/guides/`](https://rayluna147-cmd.github.io/network-connection-toolkit/guides/)）**
   - 预渲染 14 篇独立静态 HTML 技术专题，支持 Breadcrumb、文章目录（TOC）、FAQ、JSON-LD 结构化数据与深/浅色主题切换，便于开发者直接检索与阅读。
5. **自有品牌官方服务入口（[了解光年梯](https://rayluna147-cmd.github.io/network-connection-toolkit/brands/guangnianti/)）**
   - 本项目官方自有品牌为 **光年梯**，所有品牌信息集中维护于 [`src/data/brand.ts`](./src/data/brand.ts)，克制呈现于首页、独立品牌页与页脚；免费工具与技术教程始终独立开放、无弹窗打扰。
   - 官方入口：[了解光年梯](https://rayluna147-cmd.github.io/network-connection-toolkit/brands/guangnianti/) ｜ [访问光年梯官网](https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu)

---

## 功能界面预览

![Network Connection Toolkit Workbench Preview](./public/assets/workbench-preview.svg)

---

## 支持的平台 / Supported Platforms

| 平台 | 诊断与参考覆盖范围 | 典型客户端参考 |
| --- | --- | --- |
| **Windows** | 系统代理 / WinHTTP / UWP 回环 / Wintun 服务模式 / PowerShell 命令 | Clash Verge Rev, FlClash, v2rayN, Mihomo, sing-box |
| **macOS** | 系统网络代理 / `lsof` / `scutil --dns` / `netstat -rn` / `sntp` | Clash Verge Rev, FlClash, Stash, Mihomo, sing-box |
| **Linux** | `ss -ltnp 'sport = :7890'` / `ip route` / `timedatectl` (chrony/ntpd) | Mihomo, sing-box, Clash Verge Rev, FlClash, v2rayN |
| **iOS / iPadOS** | Network Extension 内存上限（OOM）/ VPN 描述文件 / 规则分流 | Shadowrocket, Stash, Quantumult X, sing-box |
| **Android** | VpnService 冲突 / 后台电池保活 / 私人 DNS / 分应用代理 | v2rayNG, FlClash, Mihomo, sing-box |

---

## 隐私与安全说明 / Privacy & Security

- **100% 本地解析**：所有 YAML 校验在浏览器本地内存运行，零配置上传、无后端数据库。
- **不收集敏感凭证**：不采集订阅 URL、节点 IP/域名、UUID、Token 或密码，不在控制台输出用户输入。
- **零第三方追踪器**：不植入广告分析脚本，仅在 `localStorage` 保存非敏感深/浅色主题键 `nct-theme`。
- **只读命令参考**：所有诊断命令仅供用户理解后自行执行，不自动修改系统时间或申请管理员权限。
- 详见 [`docs/privacy.md`](./docs/privacy.md) 与 [`SECURITY.md`](./SECURITY.md)。

---

## 技术架构 / Architecture

- **前端核心**：Vite 6 + TypeScript 5 + 原生 HTML/CSS（无重型前端框架，构建体积轻量）
- **本地 YAML 解析**：`js-yaml`（纯浏览器内存执行）
- **静态 SEO 生成层**：`scripts/generate-seo.mjs` 自动输出 14 篇独立静态 HTML 教程、`guides/index.html`、`404.html`、`robots.txt`、`sitemap.xml` 与 JSON-LD（`WebSite`、`SoftwareApplication`、`BreadcrumbList`、`Article`、`FAQPage`）
- **部署方式**：GitHub Actions（[`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml)）自动构建并部署至 GitHub Pages

---

## 安装与使用教程 / Quick Start

```bash
git clone https://github.com/rayluna147-cmd/network-connection-toolkit.git
cd network-connection-toolkit
npm install
npm run dev
```

生产构建与检查：

```bash
npm run seo:generate
npm run typecheck
npm run lint
npm run build
npm run preview
```

---

## 常见问题 / FAQ

- **YAML 检查器会上传我的配置文件吗？**
  不会。全部逻辑运行于本地浏览器内存，可在 F12 → Network 面板核验 0 上传请求。
- **为什么不提供网页一键测速？**
  浏览器沙箱无法真实探测底层代理端口与 ICMP 丢包。我们坚持不伪造测速结果，改以跨平台只读诊断命令辅助定位。
- **语法检查通过是否一定能在所有客户端运行？**
  不一定。不同客户端内核（原版 Clash、Mihomo、Stash、sing-box）支持的协议与字段版本不同，请结合目标内核日志确认。

---

## 版本更新记录 / Changelog

- **v2.3.0**：生成 `1280×640` PNG 原创社交分享封面（`social-preview.png`）、正式植入自有品牌「光年梯」星际光轨视觉与独立品牌页（`/brands/guangnianti/`）、新增 FlClash 资料与 2 篇深度专题（Proxy Groups 与代理协议选型，累计 14 篇专题 / 17 个 Sitemap URL）、完善中英双语 README。
- **v2.2.0**：上线静态 SEO 教程生成体系、`sitemap.xml`、`robots.txt`、`404.html`、JSON-LD 结构化数据及流量/搜索引擎提交文档。
- **v2.1.0**：升级 37 条 Windows / macOS / Linux 分平台只读命令与 NTP/TLS 区分。
- **v2.0.0**：重构网络故障排查向导为 9 类分类、19 个动态分支、57 个独立步骤。

详见 [`CHANGELOG.md`](./CHANGELOG.md)。

---

## 相关资源与文档入口

- [SEO 关键词与页面映射矩阵](./docs/seo-keyword-matrix.md)
- [流量统计与 Google / Bing 收录提交指南](./docs/traffic-measurement.md)
- [Social Preview 封面说明](./docs/social-preview-guide.md)
- [GitHub 自然流量增长运营手册](./docs/github-growth-playbook.md)
- [自有品牌配置说明](./docs/brand-configuration.md) · [待补充资料清单](./docs/brand-information-needed.md)
- [贡献指南](./CONTRIBUTING.md) · [安全策略](./SECURITY.md) · [许可证状态](./LICENSE-STATUS.md) · [GitHub Issues](https://github.com/rayluna147-cmd/network-connection-toolkit/issues)
