# 单品牌服务配置指南（Brand Configuration Guide）

本项目的品牌服务展示数据集中维护在 [`src/data/brand.ts`](../src/data/brand.ts) 中。

## 1. 数据结构说明

`brandServices` 是一个可扩展数组，当前仅启用 1 个主品牌对象（`primaryBrand = brandServices[0]`）。主要字段如下：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | `string` | 品牌名称（与 `description` 同时非空时，页面切换为已配置状态） |
| `description` | `string` | 客观、简洁的品牌定位说明 |
| `officialWebsite` | `string` | 官方网站链接（须以 `https://` 开头） |
| `registerUrl` | `string` | 官方注册页面链接（可选） |
| `affiliateUrl` | `string` | **独立推广链接**；留空时页面自动隐藏推广按钮，不产生死链 |
| `supportedClients` | `string[]` | 经核实支持的客户端名称列表 |
| `plans` | `BrandPlan[]` | 真实核对后的套餐信息，未提供时请保持 `[]` |
| `serviceNotes` | `string` | 客观服务说明与使用限制 |
| `refundPolicy` | `string` | 真实退款政策（如无退款政策请如实写明或留空） |
| `supportEntry` | `string` | 官方客服入口或工单系统 URL |
| `commercialDisclosure` | `string` | 商业推广关系披露声明（**禁止删除**） |
| `lastVerifiedAt` | `string` | 最近一次核对套餐与链接的日期（格式 `YYYY-MM-DD`） |

## 2. 单独修改推广链接

如需更换或暂停推广链接，只需编辑 `src/data/brand.ts` 中的 `affiliateUrl` 字段：

- 填入有效的 `https://...` 地址：页面展示带 `rel="noopener noreferrer sponsored"` 的推广入口按钮，并标注“含推广关系”。
- 置为空字符串 `""`：页面自动隐藏推广按钮，仅保留官方入口（若已填写）或展示待配置提示。

## 3. 合规填写准则

1. **严禁编造数据**：不得填写未经核实的价格、流量、在线率百分比、延迟数据或虚假用户评价。
2. **禁止泄露私人凭据**：不要将任何个人账号订阅链接、API 密钥、私人邮箱写入 `src/data/brand.ts`。
3. **保留透明披露**：`commercialDisclosure` 必须清晰告知访客存在商业合作/推广佣金关系。
4. **修改后验证**：每次编辑完 `src/data/brand.ts`，请在本地运行：

```bash
npm run typecheck
npm run lint
npm run build
```

并在本地 `npm run preview` 中检查 `#/` 与 `#/brand` 页面显示是否正常。
