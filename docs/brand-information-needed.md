# 待补充资料清单（V2.2）

以下资料需要由仓库维护者提供真实信息后填入；在未提供前，项目保持安全、诚实的待配置状态，不编造任何品牌名称、价格、官网链接、验证文件或统计 ID。

## 1. 自有品牌服务资料（填写至 `src/data/brand.ts`）
- [ ] **自有品牌名称** (`brandName`)
- [ ] **官方网站链接** (`officialUrl`，须为真实 `https://` 地址)
- [ ] **品牌 Logo** (`logo`，可选，可放于 `public/assets/`)
- [ ] **品牌介绍** (`description`)
- [ ] **核心特点列表** (`features`)
- [ ] **真实套餐列表** (`plans`：`name`、`price`、`traffic`、`billingCycle`、`notes`)
- [ ] **官方客服入口** (`contactUrl`) 与 **官方注册入口** (`registerUrl`，可选)
- [ ] **支持客户端列表** (`supportedClients`)、**服务说明** (`serviceNotes`)、**退款政策** (`refundPolicy`)、**核对日期** (`lastVerifiedAt`)

## 2. 搜索引擎站长验证资料（按需添加）
- [ ] **Google Search Console**：下载验证 HTML 文件放入 `public/`，或将验证 `<meta>` 标签加入 `index.html`（详见 `docs/traffic-measurement.md`）。
- [ ] **Bing Webmaster Tools**：通过 GSC 导入或放置 `BingSiteAuth.xml` 至 `public/`。

## 3. GitHub 仓库元信息（在 GitHub 网页端设置）
- [x] 已将全项目 GitHub 用户名统一为 `rayluna147-cmd`。
- [ ] 在 GitHub 仓库 Settings 中填写推荐的 **Repository Description** 与 **Topics**。
- [ ] 将 `public/assets/social-preview.svg` 导出为 `1280×640` PNG 并上传至 GitHub **Social preview**。
- [ ] 按 `LICENSE-STATUS.md` 决定并补充根目录正式 `LICENSE` 文件。
