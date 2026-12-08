import { renderBrandEntryCard } from '../components/brandBanner';
import { escapeHtml } from '../components/dom';
import { clientResources } from '../data/clients';
import { projectMeta } from '../data/site';
import { troubleshootScenarios } from '../tools/troubleshooting/scenarios';

const FEATURED_GUIDES = [
  {
    slug: 'clash-mihomo-yaml-validator-guide',
    title: 'Clash / Mihomo YAML 配置检查与常见语法错误指南',
    category: '配置校验',
  },
  {
    slug: 'proxy-connection-timeout-troubleshooting',
    title: '代理连接失败与 Clash 节点超时原因深度排查',
    category: '故障排查',
  },
  {
    slug: 'dns-resolution-and-fakeip-guide',
    title: 'DNS 解析异常、工作原理与 Fake-IP 冲突排查',
    category: 'DNS 诊断',
  },
  {
    slug: 'tun-mode-vs-system-proxy-guide',
    title: '系统代理与 TUN 模式区别及 TUN 无法连接排障',
    category: 'TUN 模式',
  },
  {
    slug: 'clash-verge-rev-setup-guide',
    title: 'Clash Verge Rev 配置导入、覆写与使用教程',
    category: '客户端教程',
  },
  {
    slug: 'proxy-port-occupied-and-conflict-guide',
    title: '代理端口是什么？Windows / macOS / Linux 端口占用排查',
    category: '端口排查',
  },
];

export function renderHomePage(container: HTMLElement): void {
  container.innerHTML = `
    <section class="hero-box">
      <div class="hero-meta">
        <span class="badge badge-pass">100% 浏览器本地运行</span>
        <span class="badge badge-accent">v${escapeHtml(projectMeta.version)}</span>
        <span class="badge">Zero Upload · 不上传配置文件</span>
      </div>
      <h1 class="page-title">${escapeHtml(projectMeta.displayName)}</h1>
      <p class="page-subtitle">${escapeHtml(projectMeta.description)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#/validator">打开 YAML 配置检查器</a>
        <a class="btn" href="#/troubleshoot">进入网络故障排查向导</a>
        <a class="btn" href="#/clients">浏览客户端资料库</a>
        <a class="btn" href="./guides/index.html">阅读网络技术教程</a>
      </div>
      <div class="preview-frame">
        <img src="./assets/workbench-preview.svg" alt="Network Connection Toolkit 在线 YAML 配置检查与网络诊断工作台预览" loading="lazy" />
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">核心在线工具</h2>
      <div class="grid-3">
        <article class="panel">
          <div class="panel-header">
            <h3 class="panel-title">Clash / Mihomo YAML 检查</h3>
            <span class="badge badge-pass">本地解析</span>
          </div>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.9rem;">
            在浏览器内本地检查 Clash / Mihomo YAML 语法、缩进、端口范围、DNS/TUN 结构、节点名称冲突以及策略组和规则目标引用，不上传任何配置。
          </p>
          <a class="btn btn-sm" href="#/validator">立即使用 →</a>
        </article>

        <article class="panel">
          <div class="panel-header">
            <h3 class="panel-title">动态分支网络故障排查</h3>
            <span class="badge">${troubleshootScenarios.length} 类场景</span>
          </div>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.9rem;">
            覆盖全部超时、部分节点失效、核心启动失败、DNS 异常、TUN 冲突与移动端断流，提供 Windows / macOS / Linux 分平台本机命令参考。
          </p>
          <a class="btn btn-sm" href="#/troubleshoot">开始排查 →</a>
        </article>

        <article class="panel">
          <div class="panel-header">
            <h3 class="panel-title">代理客户端配置资料库</h3>
            <span class="badge">${clientResources.length} 款客户端</span>
          </div>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.9rem;">
            整理 Clash Verge Rev、Mihomo、v2rayN、v2rayNG、Shadowrocket、Stash、Quantumult X、sing-box 的平台支持、配置差异与官方入口。
          </p>
          <a class="btn btn-sm" href="#/clients">查看资料 →</a>
        </article>
      </div>
    </section>

    <section class="section">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <h2 class="section-title" style="margin:0;">网络技术知识与故障排查专题</h2>
        <a class="btn btn-sm" href="./guides/index.html">查看全部 14 篇独立教程 →</a>
      </div>
      <div class="grid-3">
        ${FEATURED_GUIDES.map(
          (g) => `
          <a class="panel guide-card-link" href="./guides/${g.slug}/index.html">
            <span class="badge" style="margin-bottom:8px;">${escapeHtml(g.category)}</span>
            <h3 style="margin:0;font-size:0.95rem;line-height:1.45;color:var(--text-primary);">${escapeHtml(g.title)}</h3>
          </a>
        `,
        ).join('')}
      </div>
    </section>

    <section class="section">
      <div class="doc-surface">
        <h2>本地运行与安装说明</h2>
        <p>本项目基于 Vite + TypeScript + 原生 HTML/CSS 构建，无后端服务、无第三方追踪脚本，可在本地直接克隆运行或通过 GitHub Pages 访问。</p>
        <pre class="code-block"><code>git clone ${escapeHtml(projectMeta.repoUrl)}.git
cd ${escapeHtml(projectMeta.repoName)}
npm install
npm run dev</code></pre>
        <div class="grid-2" style="margin-top:16px;">
          <div class="doc-card">
            <h3 style="font-size:0.98rem;margin-bottom:6px;">更新记录 (v${escapeHtml(projectMeta.version)})</h3>
            <ul style="margin:0;padding-left:18px;font-size:0.88rem;">
              <li>V2.3：新增 1280×640 PNG 社交分享封面、FlClash 资料与 2 篇深度专题（累计 14 篇），优化自有品牌服务页</li>
              <li>V2.2：上线独立静态 SEO 教程体系、sitemap.xml、robots.txt、404.html 与 JSON-LD 结构化数据</li>
              <li>V2.1：完善 37 条 Windows / macOS / Linux 分平台诊断命令与 NTP/TLS 区分</li>
              <li>V2.0：上线 9 类场景、19 个动态现象分支、57 个独立排查步骤</li>
            </ul>
          </div>
          <div class="doc-card">
            <h3 style="font-size:0.98rem;margin-bottom:6px;">参与贡献与问题反馈</h3>
            <p style="margin:0 0 10px;font-size:0.88rem;">
              欢迎在 GitHub 提交 Issue 或 PR 改进 YAML 校验规则、补充跨平台排障命令或完善客户端资料。提交前请务必脱敏，不要贴出订阅链接或节点密钥。
            </p>
            <div class="tag-list">
              <a class="btn btn-sm" href="${escapeHtml(projectMeta.issuesUrl)}" target="_blank" rel="noopener noreferrer">提交 GitHub Issue ↗</a>
              <a class="btn btn-sm" href="#/privacy">隐私保护承诺</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      ${renderBrandEntryCard({
        contextTitle: '品牌服务 · 光年梯',
        contextHint:
          '光年梯为本项目官方展示的自有网络连接服务品牌，点击查看独立品牌介绍或直达光年梯官方网站。',
      })}
    </section>
  `;
}
