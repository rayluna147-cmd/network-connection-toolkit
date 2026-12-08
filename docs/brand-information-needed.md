# 待补充资料清单（V2.2）

以下资料需要由仓库维护者提供真实信息后填入；在未提供前，项目保持安全、诚实的待配置状态，不编造任何品牌名称、价格、官网链接、验证文件或统计 ID。

## 1. 自有品牌服务资料（填写至 `src/data/brand.ts`）
- [x] **自有品牌名称** (`brandName`)：`光年梯`
- [x] **官方网站与注册入口** (`officialUrl` / `registerUrl`)：`https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu`
- [x] **品牌原创 Logo** (`logo`)：`public/assets/guangnianti-logo.svg`
- [ ] **核心特点列表** (`features`，可选，仅填已核实特点)
- [ ] **真实套餐列表** (`plans`：`name`、`price`、`traffic`、`billingCycle`、`notes`，未提供前保持空数组)
- [ ] **节点与线路资料** (`nodeRegions`，未提供前保持空数组)
- [ ] **官方客服入口** (`contactUrl`)、**支持客户端列表** (`supportedClients`)、**服务说明** (`serviceNotes`)、**退款政策** (`refundPolicy`)

## 2. 搜索引擎站长验证资料（按需添加）
- [ ] **Google Search Console**：下载验证 HTML 文件放入 `public/`，或将验证 `<meta>` 标签加入 `index.html`（详见 `docs/traffic-measurement.md`）。
- [ ] **Bing Webmaster Tools**：通过 GSC 导入或放置 `BingSiteAuth.xml` 至 `public/`。

## 3. GitHub 仓库元信息（在 GitHub 网页端设置）
- [x] 已将全项目 GitHub 用户名统一为 `rayluna147-cmd`。
- [ ] 在 GitHub 仓库 Settings 中填写推荐的 **Repository Description** 与 **Topics**。
- [ ] 将 `public/assets/social-preview.svg` 导出为 `1280×640` PNG 并上传至 GitHub **Social preview**。
- [ ] 按 `LICENSE-STATUS.md` 决定并补充根目录正式 `LICENSE` 文件。
