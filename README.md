# Network Connection Toolkit

**Local-first network diagnostics toolkit** — Clash / Mihomo YAML configuration validator, interactive proxy troubleshooting wizard, and cross-platform client configuration reference.

**网络连接诊断工具箱** — 浏览器本地运行的 Clash / Mihomo 配置检查器、网络故障排查向导与主流代理客户端资料库。

![Network Connection Toolkit Workbench Preview](./public/assets/workbench-preview.svg)

---

## 核心特性 / Key Features

- **Clash / Mihomo YAML 配置检查（Local YAML Validator）**
  - 纯浏览器本地解析 YAML 语法、缩进（含 Tab 检测）、常见核心字段、端口范围、DNS / TUN 结构、重复节点名以及 `proxy-groups` / `rules` 引用完整性。
  - 提供错误定位、修复建议、一键载入基础示例与错误示例、复制文本检查报告。
  - **重要声明**：语法与基础结构通过不代表配置一定兼容所有客户端版本；所有检查均在浏览器本地执行，不上传用户配置。
- **交互式网络故障排查向导（Interactive Proxy Troubleshooting）**
  - 覆盖 9 类高频场景：客户端无法连接、导入订阅失败、DNS 解析异常、连接成功但无法访问网络、Windows 系统代理异常、TUN 模式问题、iOS 客户端异常、Android 客户端异常、网络延迟与丢包排查。
  - 提供现象分支定位、可勾选排查清单与可复制的本机诊断命令，不伪造任何实时网络测速结果。
- **客户端知识资料库（Client Configuration Reference）**
  - 收录 **Clash Verge Rev、Mihomo、Clash Meta、v2rayN、v2rayNG、Shadowrocket、Stash、Quantumult X、sing-box** 的平台支持、适用场景、配置差异与官方仓库/商店链接。
- **单品牌服务透明展示模块（Single-Brand Showcase）**
  - 通过 `src/data/brand.ts` 独立管理单一合作网络服务品牌，默认采用待配置状态，不编造价格、套餐、评价或测速数据，并对商业推广关系进行明确披露。
- **隐私与轻量架构（Privacy-First & Zero Backend）**
  - 基于 Vite + TypeScript + 原生 HTML/CSS 构建，无后端服务器、无数据库、无用户登录系统，不收集订阅链接或配置文件。

---

## 快速开始 / Quick Start

### 环境要求

- Node.js >= 18（推荐 LTS）
- npm >= 9

### 本地安装与运行

```bash
git clone https://github.com/rayluna147-cmd/network-connection-toolkit.git
cd network-connection-toolkit
npm install
npm run dev
```

打开终端输出的地址（默认 `http://localhost:5173`）即可在本地使用完整工具箱。

### 生产构建与检查

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

---

## 目录结构 / Project Structure

```text
network-connection-toolkit/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── main.ts                      # 路由与入口
│   ├── styles/                      # 深色工作台 + 浅色阅读区样式体系
│   ├── components/                  # 公共壳层与 DOM 工具
│   ├── tools/
│   │   ├── yaml-validator/          # Clash / Mihomo 本地 YAML 检查器
│   │   └── troubleshooting/         # 9 类网络故障排查向导数据
│   ├── data/
│   │   ├── brand.ts                 # 单品牌服务可配置数据结构
│   │   ├── clients.ts               # 9 款客户端资料库
│   │   └── site.ts                  # 站点与导航元信息
│   └── pages/                       # 首页、检查器、排障、客户端、品牌、FAQ、隐私与免责
├── public/
│   ├── favicon.svg
│   └── assets/workbench-preview.svg
├── docs/                            # 架构说明、品牌配置、GitHub 增长与维护文档
└── .github/                         # Issue / PR 模板与 GitHub Pages 部署工作流
```

---

## 品牌服务与商业推广披露

本项目首先是一个免费、开放、本地运行的网络连接诊断工具箱。同时，项目在独立的 `#/brand` 页面与首页底部保留了**单一网络服务品牌**的展示入口（配置文件见 [`src/data/brand.ts`](./src/data/brand.ts)）。

- 本项目**不是**多品牌机场排行榜，**不伪装**成独立第三方评测。
- 若维护者在 `src/data/brand.ts` 中配置了合作推广链接，页面将明确标注商业推广关系（`sponsored`）。
- 尚未配置真实资料时，页面仅显示待配置状态，不展示无效按钮，不编造价格或测速数据。
- 品牌维护指南请参阅 [`docs/brand-configuration.md`](./docs/brand-configuration.md) 与 [`docs/brand-information-needed.md`](./docs/brand-information-needed.md)。

---

## 文档导航 / Documentation

- [项目总览与架构说明](./docs/project-overview.md)
- [品牌配置说明](./docs/brand-configuration.md)
- [品牌资料待填写清单](./docs/brand-information-needed.md)
- [GitHub 自然流量增长与运营手册](./docs/github-growth-playbook.md)
- [每周维护检查清单](./docs/weekly-maintenance.md)
- [版本发布指南](./docs/release-guide.md)
- [隐私保护说明](./docs/privacy.md)
- [更新日志](./CHANGELOG.md)
- [贡献指南](./CONTRIBUTING.md)
- [安全策略](./SECURITY.md)
- [许可证状态说明](./LICENSE-STATUS.md)

---

## 问题反馈与贡献 / Feedback & Contributing

欢迎提交 Issue 或 Pull Request 帮助改进校验规则、补充客户端兼容提示或完善排障文档。

> **隐私提醒**：提交 Issue 或 PR 时请务必脱敏，**不要**粘贴任何真实订阅链接、节点域名、密码、UUID 或私人密钥。

详见 [CONTRIBUTING.md](./CONTRIBUTING.md) 与 [SECURITY.md](./SECURITY.md)。
