import { escapeHtml } from '../components/dom';
import {
  getEnabledBrands,
  hasValidUrl,
  isBrandConfigured,
  primaryBrand,
  type BrandServiceConfig,
} from '../data/brand';

function renderBrandSection(brand: BrandServiceConfig): string {
  const hasOfficial = hasValidUrl(brand.officialUrl);
  const hasRegister = hasValidUrl(brand.registerUrl);
  const hasContactUrl = hasValidUrl(brand.contactUrl);
  const hasLogo = Boolean(brand.logo.trim());
  const ctaLabel = brand.ctaLabel.trim() || '访问官方网站';

  return `
    <article class="section" style="margin-top:0;">
      <div class="hero-box" style="margin-bottom:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
          <div style="display:flex;align-items:center;gap:14px;min-width:0;">
            ${
              hasLogo
                ? `<img src="${escapeHtml(brand.logo)}" alt="${escapeHtml(brand.brandName)} Logo" width="48" height="48" style="border-radius:8px;border:1px solid var(--border-default);" />`
                : ''
            }
            <div>
              <div class="tag-list" style="margin-bottom:6px;">
                <span class="badge badge-accent">自有品牌官方服务</span>
                ${brand.lastVerifiedAt ? `<span class="badge">资料核对：${escapeHtml(brand.lastVerifiedAt)}</span>` : ''}
              </div>
              <h2 style="margin:0;font-size:1.45rem;">${escapeHtml(brand.brandName)}</h2>
            </div>
          </div>
          <div class="tag-list">
            ${
              hasOfficial
                ? `<a class="btn btn-primary" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
                : ''
            }
            ${
              hasRegister
                ? `<a class="btn" href="${escapeHtml(brand.registerUrl)}" target="_blank" rel="noopener noreferrer">官方注册入口 ↗</a>`
                : ''
            }
          </div>
        </div>
        <p style="margin:14px 0 0;color:var(--text-secondary);font-size:0.95rem;">${escapeHtml(brand.description)}</p>
        ${
          brand.features.length > 0
            ? `
          <div class="tag-list" style="margin-top:14px;">
            ${brand.features.map((f) => `<span class="badge badge-pass">${escapeHtml(f)}</span>`).join('')}
          </div>
        `
            : ''
        }
      </div>

      <div class="grid-2" style="margin-bottom:18px;">
        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">官方访问入口</h3>
          </div>
          <div class="tag-list" style="margin-bottom:12px;">
            ${
              hasOfficial
                ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
                : ''
            }
            ${
              hasRegister
                ? `<a class="btn btn-sm" href="${escapeHtml(brand.registerUrl)}" target="_blank" rel="noopener noreferrer">官方注册 ↗</a>`
                : ''
            }
            ${
              hasContactUrl
                ? `<a class="btn btn-sm" href="${escapeHtml(brand.contactUrl)}" target="_blank" rel="noopener noreferrer">官方客服 ↗</a>`
                : ''
            }
            ${
              !hasOfficial && !hasRegister && !hasContactUrl
                ? '<span style="color:var(--text-muted);font-size:0.88rem;">官网链接待配置。</span>'
                : ''
            }
          </div>
          <p style="margin:0;font-size:0.84rem;color:var(--text-muted);">
            所有价格、流量规则与服务条款请以品牌官方网站实时公示内容为准。
          </p>
        </section>

        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">支持的代理客户端</h3>
          </div>
          ${
            brand.supportedClients.length > 0
              ? `<div class="tag-list">${brand.supportedClients.map((c) => `<span class="badge">${escapeHtml(c)}</span>`).join('')}</div>`
              : '<p style="margin:0;color:var(--text-muted);font-size:0.88rem;">暂未配置客户端兼容列表。</p>'
          }
        </section>
      </div>

      <section class="doc-surface">
        <h2>套餐资料</h2>
        ${
          brand.plans.length > 0
            ? `
          <table class="data-table">
            <thead>
              <tr>
                <th>套餐名称</th>
                <th>价格</th>
                <th>流量</th>
                <th>周期</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              ${brand.plans
                .map(
                  (p) => `
                <tr>
                  <td><strong>${escapeHtml(p.name)}</strong></td>
                  <td>${escapeHtml(p.price || '以官网为准')}</td>
                  <td>${escapeHtml(p.traffic || '以官网为准')}</td>
                  <td>${escapeHtml(p.billingCycle || '-')}</td>
                  <td>${escapeHtml(p.notes || '-')}</td>
                </tr>
              `,
                )
                .join('')}
            </tbody>
          </table>
        `
            : '<p style="margin:0;">当前暂未填写套餐价格数据，请直接访问官方网站查阅最新套餐。</p>'
        }

        <div class="grid-2" style="margin-top:18px;">
          <div class="doc-card">
            <h3 style="font-size:0.96rem;margin-bottom:6px;">服务说明</h3>
            <p style="margin:0;font-size:0.88rem;">${escapeHtml(brand.serviceNotes || '暂未填写服务说明。')}</p>
          </div>
          <div class="doc-card">
            <h3 style="font-size:0.96rem;margin-bottom:6px;">退款政策与官方客服</h3>
            <p style="margin:0 0 8px;font-size:0.88rem;"><strong>退款政策：</strong>${escapeHtml(brand.refundPolicy || '未提供，请在订阅前查阅官网条款。')}</p>
            <p style="margin:0;font-size:0.88rem;">
              <strong>官方客服：</strong>
              ${
                hasContactUrl
                  ? `<a href="${escapeHtml(brand.contactUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(brand.contactUrl)} ↗</a>`
                  : escapeHtml(brand.contactUrl || '暂未配置')
              }
            </p>
          </div>
        </div>
      </section>
    </article>
  `;
}

export function renderBrandPage(container: HTMLElement): void {
  const enabledBrands = getEnabledBrands();
  const configuredBrands = enabledBrands.filter((b) => isBrandConfigured(b));

  const disclosureBlock = `
    <div class="callout callout-info" style="margin-bottom:20px;">
      <strong>自有品牌官方展示说明：</strong>
      ${escapeHtml(primaryBrand.brandDisclosure)}
    </div>
  `;

  if (configuredBrands.length === 0) {
    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">品牌服务（自有品牌官方展示）</h1>
        <p class="page-subtitle">
          集中展示本项目维护团队自有网络服务品牌的官方信息。所有品牌数据统一维护在 <code class="inline-code">src/data/brand.ts</code> 中，支持后续扩展多个自有品牌。
        </p>
      </div>

      ${disclosureBlock}

      <section class="doc-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h2 style="margin:0;">当前状态：自有品牌资料待配置</h2>
          <span class="badge badge-warn">PENDING CONFIGURATION</span>
        </div>
        <p>
          维护者尚未在 <code class="inline-code">src/data/brand.ts</code> 中填写自有品牌的正式名称与官方网站资料。
          本页面坚持透明与真实原则：<strong>不编造品牌名称、不虚构套餐价格、不制造虚假测速或用户评价，也不展示无效的官网按钮</strong>。
        </p>

        <div class="doc-card" style="margin-top:16px;">
          <h3 style="font-size:0.96rem;margin-bottom:8px;">待填写的自有品牌配置字段（<code class="inline-code">src/data/brand.ts</code>）</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>字段名</th>
                <th>说明</th>
                <th>当前状态</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code class="inline-code">brandName</code></td><td>自有品牌正式名称</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">officialUrl</code></td><td>自有品牌官方网站 URL（https://）</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">logo</code></td><td>品牌 Logo 图片路径或 URL（可选）</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">description</code></td><td>客观品牌介绍与定位</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">features</code></td><td>核心特点列表（仅填已核实特性）</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">plans</code></td><td>真实套餐名称、价格、流量与计费周期</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">contactUrl</code></td><td>官方客服或工单支持入口</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">ctaLabel</code></td><td>官方访问按钮文案（默认“访问官方网站”）</td><td>已设默认值</td></tr>
            </tbody>
          </table>
        </div>

        <p style="margin-top:16px;font-size:0.88rem;">
          填写完毕后，首页、故障排查完成区、客户端资料库、技术教程页与本页面将自动同步更新。配置指南见 <code class="inline-code">docs/brand-configuration.md</code>。
        </p>
      </section>
    `;
    return;
  }

  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">品牌服务（自有品牌官方展示）</h1>
      <p class="page-subtitle">
        本项目维护团队自有网络服务品牌官方资料与访问入口，所有数据集中维护于 <code class="inline-code">src/data/brand.ts</code>。
      </p>
    </div>

    ${disclosureBlock}

    ${configuredBrands.map((b) => renderBrandSection(b)).join('')}
  `;
}
