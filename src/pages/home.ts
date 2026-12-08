import { escapeHtml } from '../components/dom';
import { hasValidUrl, isBrandConfigured, primaryBrand } from '../data/brand';
import { clientResources } from '../data/clients';
import { projectMeta } from '../data/site';
import { troubleshootScenarios } from '../tools/troubleshooting/scenarios';

export function renderHomePage(container: HTMLElement): void {
  const configured = isBrandConfigured(primaryBrand);
  const affiliateValid = hasValidUrl(primaryBrand.affiliateUrl);

  container.innerHTML = `
    <section class="hero-box">
      <div class="hero-meta">
        <span class="badge badge-pass">100% 浏览器本地运行</span>
        <span class="badge badge-accent">v${escapeHtml(projectMeta.version)}</span>
        <span class="badge">Zero Upload · 无后端数据库</span>
      </div>
      <h1 class="page-title">${escapeHtml(projectMeta.displayName)}</h1>
      <p class="page-subtitle">${escapeHtml(projectMeta.description)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#/validator">打开 YAML 配置检查器</a>
        <a class="btn" href="#/troubleshoot">进入网络故障排查向导</a>
        <a class="btn" href="#/clients">浏览客户端资料库</a>
      </div>
      <div class="preview-frame">
        <img src="./assets/workbench-preview.svg" alt="Network Connection Toolkit 工作台预览" loading="lazy" />
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">核心功能模块</h2>
      <div class="grid-3">
        <article class="panel">
          <div class="panel-header">
            <h3 class="panel-title">Clash / Mihomo YAML 检查</h3>
            <span class="badge badge-pass">本地解析</span>
          </div>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.9rem;">
            在浏览器内本地检查 YAML 语法、缩进、端口范围、DNS/TUN 结构、节点名称冲突以及策略组和规则目标引用，不上传任何配置。
          </p>
          <a class="btn btn-sm" href="#/validator">立即使用 →</a>
        </article>

        <article class="panel">
          <div class="panel-header">
            <h3 class="panel-title">交互式网络故障排查</h3>
            <span class="badge">${troubleshootScenarios.length} 类场景</span>
          </div>
          <p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.9rem;">
            覆盖无法连接、订阅导入失败、DNS 异常、Windows 系统代理、TUN 模式、iOS/Android 客户端与高延迟丢包排查，提供可执行命令清单。
          </p>
          <a class="btn btn-sm" href="#/troubleshoot">开始排查 →</a>
        </article>

        <article class="panel">
          <div class="panel-header">
            <h3 class="panel-title">客户端配置资料库</h3>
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
      <div class="doc-surface">
        <h2>本地运行与安装说明</h2>
        <p>本项目基于 Vite + TypeScript + 原生 HTML/CSS 构建，无后端服务、无外部追踪脚本，可在本地直接克隆运行或部署至 GitHub Pages。</p>
        <pre class="code-block"><code>git clone ${escapeHtml(projectMeta.repoUrlPlaceholder)}.git
cd ${escapeHtml(projectMeta.repoName)}
npm install
npm run dev</code></pre>
        <div class="grid-2" style="margin-top:16px;">
          <div class="doc-card">
            <h3 style="font-size:0.98rem;margin-bottom:6px;">更新记录 (v${escapeHtml(projectMeta.version)})</h3>
            <ul style="margin:0;padding-left:18px;font-size:0.88rem;">
              <li>上线本地 Clash / Mihomo YAML 语法与结构检查器</li>
              <li>上线 9 类常见网络与代理故障交互式排查向导</li>
              <li>建立 9 款主流代理客户端资料与官方资源索引</li>
              <li>提供单品牌合作服务透明披露与可配置模块</li>
            </ul>
          </div>
          <div class="doc-card">
            <h3 style="font-size:0.98rem;margin-bottom:6px;">参与贡献与问题反馈</h3>
            <p style="margin:0 0 10px;font-size:0.88rem;">
              欢迎通过 GitHub Issues 报告校验规则边界、补充客户端兼容说明或提交排查案例。提交前请务必脱敏，不要贴出订阅链接或节点密钥。
            </p>
            <div class="tag-list">
              <a class="btn btn-sm" href="#/faq">FAQ 与反馈说明</a>
              <a class="btn btn-sm" href="#/privacy">隐私保护承诺</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="panel">
        <div class="panel-header">
          <h2 class="panel-title">品牌服务入口（含商业推广披露）</h2>
          <span class="badge ${configured ? 'badge-accent' : 'badge-warn'}">${configured ? '已配置单一品牌' : '品牌资料待配置'}</span>
        </div>
        <p style="margin:0 0 10px;font-size:0.9rem;color:var(--text-secondary);">
          ${
            configured
              ? `${escapeHtml(primaryBrand.name)}：${escapeHtml(primaryBrand.description)}`
              : '本项目支持在独立模块中合规展示单一网络服务品牌。当前尚未填写品牌资料，未编造任何价格、套餐或测速数据。'
          }
        </p>
        <p style="margin:0 0 14px;font-size:0.82rem;color:var(--text-muted);">
          ${escapeHtml(primaryBrand.commercialDisclosure)}
        </p>
        <div class="tag-list">
          <a class="btn btn-sm" href="#/brand">查看品牌服务详情</a>
          ${
            configured && affiliateValid
              ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(primaryBrand.affiliateUrl)}" target="_blank" rel="noopener noreferrer sponsored">前往推广入口（含推广关系）</a>`
              : ''
          }
        </div>
      </div>
    </section>
  `;
}
