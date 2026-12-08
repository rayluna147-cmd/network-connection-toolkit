# 流量统计与 Google / Bing 搜索引擎提交指南

本指南说明 `network-connection-toolkit` 在**不牺牲用户隐私、不植入未授权第三方追踪代码**的前提下，如何区分各项数据指标，以及如何完成 Google Search Console 与 Bing Webmaster Tools 的验证与索引提交。

---

## 一、8 项核心指标的区别与查看方式

| 指标 | 数据来源 | 含义与查看方式 | 统计限制说明 |
| --- | --- | --- | --- |
| 1. GitHub 仓库访问量 | GitHub Insights → Traffic | 仓库页面总浏览量（Views）与独立访客（Unique visitors） | 仅保留最近 14 天滚动窗口，需每周手动归档 |
| 2. GitHub 克隆量 | GitHub Insights → Traffic | `git clone` 次数与独立克隆者（Unique cloners） | 包含部分自动化镜像或 CI 拉取 |
| 3. GitHub 外部引荐来源 | GitHub Insights → Traffic → Referring sites | 从搜索引擎、技术社区或外部链接进入仓库的来源域名 | 仅保留最近 14 天 |
| 4. GitHub Pages 网站访问量 | 自选隐私友好统计（待维护者决定是否接入） | 静态站点的 PV / UV；GitHub Pages 默认不自带原生访问统计 | 若不接入外部统计，以搜索引擎点击量 + 目标站引荐为主 |
| 5. Google 自然搜索点击 | Google Search Console → Performance | 用户在 Google 搜索结果中实际点击进入站点的次数（Clicks） | 存在 1–2 天数据延迟，仅反映 Google 来源 |
| 6. Google 自然搜索展示 | Google Search Console → Performance | 站点页面出现在 Google 搜索结果中的曝光次数（Impressions）与平均排名 | 展示高但点击低时，应优化页面 `<title>` 与 `meta description` |
| 7. Bing 搜索流量 | Bing Webmaster Tools → Search Performance | 来自 Bing（含部分合作搜索渠道）的曝光、点击与关键词查询 | 需独立验证后开始积累历史数据 |
| 8. 品牌服务入口点击 | 自有品牌官网自身来路分析（Referrer / UTM） | 访客从本站点击自有品牌官方链接到达官网的访问量 | 建议在自有品牌官网侧通过 `document.referrer` 或明确的参数统计，无需在工具站植入侵扰性追踪器 |

---

## 二、Google Search Console 验证与提交步骤

> 注意：本项目未预置任何虚假验证文件或统计 ID。请使用你自己的 Google 账号按以下步骤完成验证。

1. 打开 [Google Search Console](https://search.google.com/search-console/)，点击 **添加资源（Add property）**。
2. 选择 **网址前缀（URL prefix）**，输入完整 GitHub Pages 项目路径：
   ```text
   https://rayluna147-cmd.github.io/network-connection-toolkit/
   ```
3. 选择以下任一官方验证方式：
   - **方式 A（推荐 · HTML 文件验证）**：下载 Google 提供的 `googleXXXXXXXX.html` 文件，放入仓库 `public/` 目录，提交并等待 GitHub Pages 部署生效后点击“验证”。
   - **方式 B（HTML Meta 标签验证）**：将 Google 提供的 `<meta name="google-site-verification" content="..." />` 添加到 `index.html` 的 `<head>` 中，提交部署后点击“验证”。
4. 验证通过后，进入左侧 **站点地图（Sitemaps）**，提交：
   ```text
   https://rayluna147-cmd.github.io/network-connection-toolkit/sitemap.xml
   ```

---

## 三、Bing Webmaster Tools 验证与提交步骤

1. 打开 [Bing Webmaster Tools](https://www.bing.com/webmasters/) 并登录。
2. 可选择 **直接从 Google Search Console 导入站点**（最快捷，免二次验证），或手动添加：
   ```text
   https://rayluna147-cmd.github.io/network-connection-toolkit/
   ```
3. 若手动验证，可将 Bing 提供的 `BingSiteAuth.xml` 放入 `public/` 目录，或添加 `<meta name="msvalidate.01" content="..." />` 至 `index.html`。
4. 进入左侧 **Sitemaps**，提交：
   ```text
   https://rayluna147-cmd.github.io/network-connection-toolkit/sitemap.xml
   ```

---

## 四、搜索索引检查清单

提交 `sitemap.xml` 后 3–14 天内，按以下步骤核查收录质量：

1. **检查 `robots.txt` 与 `sitemap.xml` 可访问性**：
   - `https://rayluna147-cmd.github.io/network-connection-toolkit/robots.txt`
   - `https://rayluna147-cmd.github.io/network-connection-toolkit/sitemap.xml`
2. **使用 Search Console 网址检查（URL Inspection）**：
   - 抽检首页 `/`、教程中心 `/guides/` 以及 2–3 篇重点专题页（如 `/guides/clash-mihomo-yaml-validator-guide/`），确认返回状态为 `200`、Canonical 指向自身且未被误标 `noindex`。
3. **搜索收录抽检**：
   - 在 Google / Bing 中使用 `site:rayluna147-cmd.github.io/network-connection-toolkit/` 查看已收录页面列表与标题摘要展示效果。
4. **结构化数据校验**：
   - 使用 Google Rich Results Test 抽检首页与任意一篇教程页，确认 `WebSite`、`SoftwareApplication`、`BreadcrumbList`、`Article`、`FAQPage` 无语法报错。
