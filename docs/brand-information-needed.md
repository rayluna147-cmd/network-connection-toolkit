# 品牌资料待填写清单（Brand Information Needed）

当前 `src/data/brand.ts` 中的单一品牌字段均保持空值，页面已安全呈现“待配置”状态，未编造任何价格、流量或服务承诺。

在正式对外展示品牌服务前，请收集并核实以下信息，然后按 [`docs/brand-configuration.md`](./brand-configuration.md) 填入 `src/data/brand.ts`：

## 1. 基础信息（必填，填完后自动启用品牌展示页）
- [ ] **品牌名称** (`name`)：
- [ ] **品牌介绍** (`description`)：客观说明定位、主要适用人群与服务特点（不使用夸大或虚假宣传语）

## 2. 入口链接（须为真实可访问的 `https://` 链接）
- [ ] **官方网站** (`officialWebsite`)：
- [ ] **官方注册入口** (`registerUrl`)：
- [ ] **商业推广链接** (`affiliateUrl`)：可独立修改；如暂不启用推广，请保持 `""`

## 3. 客户端与套餐资料（仅填经核实的公开数据）
- [ ] **支持的客户端列表** (`supportedClients`)：例如 `["Clash Verge Rev", "Mihomo", "Shadowrocket", "Stash", "v2rayN", "sing-box"]`
- [ ] **真实套餐列表** (`plans`)：
  - 套餐名称 (`name`)
  - 真实价格 (`price`)
  - 流量额度 (`traffic`)
  - 计费周期 (`billingCycle`)
  - 补充说明 (`notes`，如设备数限制、流量重置规则等)

## 4. 服务条款与售后信息
- [ ] **服务说明** (`serviceNotes`)：
- [ ] **退款政策** (`refundPolicy`)：如实写明是否支持退款及退款条件
- [ ] **客服入口** (`supportEntry`)：官网工单地址、官方支持文档或公开客服频道（切勿填私人邮箱）
- [ ] **资料核对日期** (`lastVerifiedAt`)：例如 `2026-12-08`

## 5. 仓库占位符替换（发布到 GitHub 前核对）
- [x] 已将 `README.md`、`src/data/site.ts` 与 `docs/release-guide.md` 中的 GitHub 用户名配置为 `rayluna147-cmd`。
- [ ] 决定开源许可证并按 `LICENSE-STATUS.md` 补充正式 `LICENSE` 文件。
