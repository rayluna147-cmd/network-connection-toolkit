# 项目总览（Project Overview）

## 1. 项目定位

`network-connection-toolkit` 是一个面向个人开发者与代理客户端用户的**本地优先（Local-First）网络连接诊断工具箱**。

本项目通过真实有用的开源诊断工具、结构化故障排查流程与跨平台客户端参考资料，在 GitHub 平台内获得自然搜索发现与开发者关注，并在完全透明、合规的前提下，为单一合作网络服务品牌提供独立展示入口。

## 2. 技术架构

- **构建工具**：Vite 6 + TypeScript 5（严格类型检查）
- **界面层**：原生 HTML/CSS + 模块化 TypeScript，零重型框架依赖
- **YAML 解析**：`js-yaml`（纯浏览器本地执行，无任何网络上传）
- **路由模式**：Hash 路由（`#/`、`#/validator`、`#/troubleshoot`、`#/clients`、`#/brand`、`#/faq`、`#/privacy`、`#/disclaimer`），天然兼容 GitHub Pages 静态部署
- **数据层**：无后端、无数据库，所有静态资料与单品牌配置以 TypeScript 模块形式维护在 `src/data/` 中

## 3. 核心功能模块

1. **Clash / Mihomo YAML 配置检查器（`src/tools/yaml-validator/`）**
   - 语法解析与精确行/列报错提示
   - Tab 缩进检测、端口范围检测、运行模式与日志级别校验
   - DNS / TUN 结构校验、安全基线提示（`external-controller` / `allow-lan`）
   - 节点重复名检测、策略组与规则目标引用完整性检查、`MATCH` 位置检查
2. **交互式网络故障排查向导（`src/tools/troubleshooting/`）**
   - 9 大高频故障场景，支持现象分支引导与可勾选排障步骤
   - 提供可一键复制的本地诊断命令（如 `nslookup`、`ipconfig`、`netsh`、`curl`）
3. **客户端资料库（`src/data/clients.ts`）**
   - 覆盖 9 款主流客户端/内核，支持按平台与关键词检索，全部链接为官方来源
4. **单品牌服务展示（`src/data/brand.ts`）**
   - 可扩展的单品牌槽位，默认待配置状态，强制透明披露商业推广关系

## 4. 非目标声明（Non-Goals）

- 不建设博客文章系统或传统 SEO 内容站
- 不建设多品牌机场排行榜或商城
- 不提供订阅转换后端或代理节点中转服务
- 不伪造测速数据、不编造用户评价、不隐藏商业推广关系
