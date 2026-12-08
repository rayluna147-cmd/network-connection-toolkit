# 自有品牌服务配置指南（Brand Configuration Guide）

本项目的自有品牌服务展示数据集中维护在 [`src/data/brand.ts`](../src/data/brand.ts) 中，首页、故障排查完成区、客户端资料库、全部 12 篇静态技术教程页与“品牌服务”页面均统一从此文件读取，无需在多个页面重复修改。

## 1. 数据结构说明（支持扩展多个自有品牌）

`brandServices` 是一个数组（当前启用 1 个主品牌槽位 `primaryBrand = brandServices[0]`，后续可直接向数组追加新的自有品牌对象）：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `brandName` | `string` | 自有品牌正式名称（与 `description` 同时非空时，页面自动从待配置切换为正式展示） |
| `officialUrl` | `string` | 自有品牌官方网站链接（须为 `https://` 开头；留空时不渲染无效按钮） |
| `logo` | `string` | 品牌 Logo 相对路径（如 `./assets/brand-logo.svg`）或图片 URL（可选） |
| `description` | `string` | 客观、简洁的品牌定位与服务介绍 |
| `features` | `string[]` | 核心特点标签列表（仅填已核实特点） |
| `plans` | `BrandPlan[]` | 真实核对后的套餐信息（未提供时保持 `[]`） |
| `contactUrl` | `string` | 官方客服、工单或支持入口 |
| `ctaLabel` | `string` | 官方访问按钮文案（默认 `"访问官方网站"`） |
| `registerUrl` | `string` | 官方注册页面链接（可选） |
| `supportedClients` | `string[]` | 核实支持的客户端名称列表 |
| `serviceNotes` | `string` | 客观服务说明与使用限制 |
| `refundPolicy` | `string` | 真实退款政策 |
| `brandDisclosure` | `string` | 自有品牌官方归属说明（明确为我方自有品牌，不得表述为第三方） |
| `lastVerifiedAt` | `string` | 最近一次核对资料的日期（`YYYY-MM-DD`） |

## 2. 修改后同步更新静态教程页与生产构建

由于静态 SEO 教程页也会在构建时自动读取 `src/data/brand.ts`，修改完品牌资料后请运行：

```bash
npm run build
```

该命令会自动依次执行 `npm run seo:generate`、`tsc --noEmit` 与 `vite build`，使全站所有入口同步更新。
