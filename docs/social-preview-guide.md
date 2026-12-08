# GitHub Social Preview 封面设计说明

## 1. 封面资源文件

项目已生成标准 `1280 × 640` 比例（GitHub Social Preview 与 Open Graph 推荐尺寸）的矢量封面图：

- 源文件：[`public/assets/social-preview.svg`](../public/assets/social-preview.svg)

## 2. 视觉结构与核心卖点

- **配色体系**：延续项目深色技术工作台视觉（`#0D1117` 底色、`#161B22` 卡片、`#30363D` 描边、`#58A6FF` 科技蓝与 `#3FB950` 本地隐私绿），避免廉价渐变。
- **顶部信任标签**：`Local-First · Zero Upload`（突出纯本地运行、零上传）。
- **主标题**：`Network Connection Toolkit` + 中文副标题 `Clash / Mihomo YAML 本地配置检查 · 跨平台网络故障诊断 · 代理客户端教程`。
- **三大功能支柱卡片**：
  1. `01 / YAML VALIDATOR` — Clash & Mihomo 配置检查
  2. `02 / TROUBLESHOOTING` — 动态分支网络故障排查（Windows / macOS / Linux）
  3. `03 / DOCS & CLIENTS` — 客户端资料与 12 篇网络技术教程
- **底部标识**：仓库路径 `github.com/rayluna147-cmd/network-connection-toolkit` 与 GitHub Pages 域名。

## 3. 上传到 GitHub 仓库的方法（由维护者手动操作）

GitHub 仓库设置要求 Social Preview 上传 `PNG` 或 `JPG`（1280×640）：

1. 在浏览器中打开 `public/assets/social-preview.svg` 或使用任意矢量工具导出为 `1280×640` 的 PNG 图片。
2. 进入 GitHub 仓库 → **Settings → General → Social preview → Edit → Upload an image** 上传 PNG 文件。
