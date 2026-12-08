import { escapeHtml } from '../components/dom';
import { hasValidUrl, isBrandConfigured, primaryBrand } from '../data/brand';

export function renderBrandPage(container: HTMLElement): void {
  const brand = primaryBrand;
  const configured = isBrandConfigured(brand);
  const hasOfficial = hasValidUrl(brand.officialWebsite);
  const hasRegister = hasValidUrl(brand.registerUrl);
  const hasAffiliate = hasValidUrl(brand.affiliateUrl);
  const hasSupportUrl = hasValidUrl(brand.supportEntry);

  const disclosureBlock = `
    <div class="callout callout-warn" style="margin-bottom:20px;">
      <strong>商业推广与利益关系披露：</strong>
      ${escapeHtml(brand.commercialDisclosure)}
    </div>
  `;

  if (!configured) {
    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">单一品牌网络服务展示</h1>
        <p class="page-subtitle">
          透明、合规的单品牌服务说明入口。所有资料均由维护者在 <code class="inline-code">src/data/brand.ts</code> 中配置，未提供真实资料时不虚构任何价格或评价。
        </p>
      </div>

      ${disclosureBlock}

      <section class="doc-surface">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h2 style="margin:0;">当前状态：品牌资料待配置</h2>
          <span class="badge badge-warn">PENDING CONFIGURATION</span>
        </div>
        <p>
          维护者尚未在 <code class="inline-code">src/data/brand.ts</code> 中填写单一合作机场品牌的真实资料。
          为保持项目诚信与透明度，本页面<strong>不生成虚构价格、不编造套餐流量、不展示虚假测速数据、不展示无效推广按钮</strong>。
        </p>

        <div class="doc-card" style="margin-top:16px;">
          <h3 style="font-size:0.96rem;margin-bottom:8px;">待补充的品牌字段清单</h3>
          <table class="data-table">
            <thead>
              <tr>
                <th>字段名</th>
                <th>说明</th>
                <th>当前状态</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code class="inline-code">name</code></td><td>品牌名称</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">description</code></td><td>客观品牌介绍与定位</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">officialWebsite</code></td><td>官方网站链接（https://）</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">registerUrl</code></td><td>官方注册入口（可选）</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">affiliateUrl</code></td><td>独立推广链接（留空时不显示推广按钮）</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">supportedClients</code></td><td>核实支持的客户端列表</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">plans</code></td><td>真实套餐名称、价格、流量与计费周期</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">serviceNotes</code> / <code class="inline-code">refundPolicy</code></td><td>服务说明与退款政策</td><td>待填写</td></tr>
              <tr><td><code class="inline-code">supportEntry</code></td><td>官方客服或工单入口</td><td>待填写</td></tr>
            </tbody>
          </table>
        </div>

        <p style="margin-top:16px;font-size:0.88rem;">
          配置说明文档请参阅仓库内的 <code class="inline-code">docs/brand-configuration.md</code> 与 <code class="inline-code">docs/brand-information-needed.md</code>。
        </p>
      </section>
    `;
    return;
  }

  container.innerHTML = `
    <div class="page-header">
      <div class="tag-list" style="margin-bottom:8px;">
        <span class="badge badge-accent">单品牌服务展示</span>
        ${brand.lastVerifiedAt ? `<span class="badge">资料核对日期：${escapeHtml(brand.lastVerifiedAt)}</span>` : ''}
      </div>
      <h1 class="page-title">${escapeHtml(brand.name)}</h1>
      <p class="page-subtitle">${escapeHtml(brand.description)}</p>
    </div>

    ${disclosureBlock}

    <div class="grid-2">
      <section class="panel">
        <div class="panel-header">
          <h2 class="panel-title">服务入口</h2>
          <span class="badge">官方与推广入口区分</span>
        </div>
        <div class="tag-list" style="margin-bottom:14px;">
          ${
            hasAffiliate
              ? `<a class="btn btn-primary" href="${escapeHtml(brand.affiliateUrl)}" target="_blank" rel="noopener noreferrer sponsored">通过推广链接前往（含推广关系） ↗</a>`
              : ''
          }
          ${
            hasOfficial
              ? `<a class="btn" href="${escapeHtml(brand.officialWebsite)}" target="_blank" rel="noopener noreferrer">访问官方网站 ↗</a>`
              : ''
          }
          ${
            hasRegister
              ? `<a class="btn" href="${escapeHtml(brand.registerUrl)}" target="_blank" rel="noopener noreferrer">官方注册入口 ↗</a>`
              : ''
          }
          ${
            !hasAffiliate && !hasOfficial && !hasRegister
              ? '<span style="color:var(--text-muted);font-size:0.88rem;">暂未配置可用的外部入口链接。</span>'
              : ''
          }
        </div>
        <p style="margin:0;font-size:0.84rem;color:var(--text-muted);">
          提示：推广链接为空时不会渲染按钮；请始终以品牌官网公布的最新条款与价格为准。
        </p>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2 class="panel-title">客户端兼容信息</h2>
        </div>
        ${
          brand.supportedClients.length > 0
            ? `<div class="tag-list">${brand.supportedClients.map((c) => `<span class="badge">${escapeHtml(c)}</span>`).join('')}</div>`
            : '<p style="margin:0;color:var(--text-muted);font-size:0.88rem;">暂未填写客户端兼容列表。</p>'
        }
      </section>
    </div>

    <section class="section doc-surface">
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
          : '<p style="margin:0;">当前未配置套餐价格数据，请以服务商官方网站公示信息为准。</p>'
      }

      <div class="grid-2" style="margin-top:18px;">
        <div class="doc-card">
          <h3 style="font-size:0.96rem;margin-bottom:6px;">服务说明</h3>
          <p style="margin:0;font-size:0.88rem;">${escapeHtml(brand.serviceNotes || '暂未填写服务说明。')}</p>
        </div>
        <div class="doc-card">
          <h3 style="font-size:0.96rem;margin-bottom:6px;">退款政策与客服入口</h3>
          <p style="margin:0 0 8px;font-size:0.88rem;"><strong>退款政策：</strong>${escapeHtml(brand.refundPolicy || '未提供，请在购买前查阅官网条款。')}</p>
          <p style="margin:0;font-size:0.88rem;">
            <strong>客服入口：</strong>
            ${
              hasSupportUrl
                ? `<a href="${escapeHtml(brand.supportEntry)}" target="_blank" rel="noopener noreferrer">${escapeHtml(brand.supportEntry)} ↗</a>`
                : escapeHtml(brand.supportEntry || '暂未配置')
            }
          </p>
        </div>
      </div>
    </section>
  `;
}
