import { escapeHtml } from '../components/dom';
import {
  getEnabledBrands,
  hasValidUrl,
  isBrandConfigured,
  primaryBrand,
  type BrandPlan,
  type BrandServiceConfig,
} from '../data/brand';

function renderMonthlyPlanCard(plan: BrandPlan, officialUrl: string): string {
  return `
    <article class="plan-card" data-plan-id="${escapeHtml(plan.id)}">
      <div class="plan-card-head">
        <div>
          <h3 class="plan-card-name">${escapeHtml(plan.name)}</h3>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:2px;">${escapeHtml(plan.billingCycle)}</div>
        </div>
        ${plan.badge ? `<span class="badge badge-accent">${escapeHtml(plan.badge)}</span>` : ''}
      </div>

      <div class="plan-price-row">
        <span class="plan-price-amount">${escapeHtml(plan.priceAmount)}</span>
        <span class="plan-price-unit">${escapeHtml(plan.priceUnit)}</span>
      </div>

      <div class="plan-meta-strip">
        <span><strong>每月流量：</strong>${escapeHtml(plan.traffic)}</span>
        <span>·</span>
        <span>IPLC 专线 · X1 倍率</span>
      </div>

      <ul class="plan-benefits">
        ${plan.benefits.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>

      <div class="plan-card-footer">
        <span style="font-size:0.8rem;color:var(--text-muted);">官方直达订阅</span>
        <a
          class="btn btn-primary"
          href="${escapeHtml(officialUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >立即订阅 ↗</a>
      </div>
    </article>
  `;
}

function renderAnnualLimitedCard(plan: BrandPlan, officialUrl: string): string {
  return `
    <article class="plan-annual-card" data-plan-id="${escapeHtml(plan.id)}">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:14px;">
        <div>
          <div class="tag-list" style="margin-bottom:6px;">
            <span class="badge badge-accent">${escapeHtml(plan.badge || '年付限时')}</span>
            <span class="badge">${escapeHtml(plan.billingCycle)}</span>
          </div>
          <h3 class="plan-card-name" style="font-size:1.25rem;">${escapeHtml(plan.name)}</h3>
        </div>
        <div style="text-align:right;">
          <div class="plan-price-row" style="margin:0;justify-content:flex-end;">
            <span class="plan-price-amount">${escapeHtml(plan.priceAmount)}</span>
            <span class="plan-price-unit">${escapeHtml(plan.priceUnit)}</span>
          </div>
          <div style="font-size:0.84rem;color:var(--text-secondary);margin-top:2px;">每月流量：<strong>${escapeHtml(plan.traffic)}</strong></div>
        </div>
      </div>

      <div class="plan-meta-strip">
        <span><strong>年度特惠周期：</strong>${escapeHtml(plan.price)}</span>
        <span>·</span>
        <span><strong>每月流量：</strong>${escapeHtml(plan.traffic)}</span>
        <span>·</span>
        <span>按购买日起算每 30 天自动重置流量</span>
      </div>

      <ul class="plan-benefits plan-benefits-2col">
        ${plan.benefits.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>

      <div class="plan-card-footer">
        <span style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(plan.notes)}</span>
        <a
          class="btn btn-primary"
          href="${escapeHtml(officialUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >立即订阅 ↗</a>
      </div>
    </article>
  `;
}

function renderDedicatedPlanCard(plan: BrandPlan, officialUrl: string): string {
  return `
    <article class="plan-dedicated-card" data-plan-id="${escapeHtml(plan.id)}">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:16px;">
        <div>
          <div class="tag-list" style="margin-bottom:8px;">
            <span class="badge badge-accent">${escapeHtml(plan.badge || '独享私人专线')}</span>
            <span class="badge">IEPL 专线链路</span>
            <span class="badge">独立公网 IP · 一人一线</span>
          </div>
          <h3 class="plan-card-name" style="font-size:1.4rem;color:#f8fafc;">${escapeHtml(plan.name)}</h3>
          <p style="margin:6px 0 0;font-size:0.9rem;color:#cbd5e1;">${escapeHtml(plan.notes)}</p>
        </div>
        <div>
          <div class="plan-price-row" style="margin:0;">
            <span class="plan-price-amount">${escapeHtml(plan.priceAmount)}</span>
            <span class="plan-price-unit">${escapeHtml(plan.priceUnit)}</span>
          </div>
          <div style="font-size:0.86rem;color:#7dd3fc;margin-top:4px;">每月独享流量：<strong>${escapeHtml(plan.traffic)}</strong></div>
        </div>
      </div>

      <div class="plan-meta-strip">
        <span><strong>周期：</strong>${escapeHtml(plan.billingCycle)}</span>
        <span>·</span>
        <span><strong>流量：</strong>${escapeHtml(plan.traffic)}</span>
        <span>·</span>
        <span>非公共节点池 · 独立带宽资源 · 专属技术支持</span>
      </div>

      <ul class="plan-benefits plan-benefits-2col">
        ${plan.benefits.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>

      <div class="plan-card-footer">
        <span style="font-size:0.84rem;color:#94a3b8;">一人一线专属配置与订阅 · 详情以光年梯官网为准</span>
        <a
          class="btn btn-stellar"
          href="${escapeHtml(officialUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >立即订阅 ↗</a>
      </div>
    </article>
  `;
}

function renderBrandSection(brand: BrandServiceConfig): string {
  const hasOfficial = hasValidUrl(brand.officialUrl);
  const officialUrl = brand.officialUrl;
  const ctaLabel = brand.ctaLabel.trim() || '访问光年梯官网';
  const staticBrandHref = brand.slug ? `./brands/${brand.slug}/index.html` : '';

  const monthlyPlans = brand.plans.filter((p) => p.category === 'monthly');
  const annualPlans = brand.plans.filter((p) => p.category === 'annual-limited');
  const dedicatedPlans = brand.plans.filter((p) => p.category === 'dedicated');

  return `
    <article class="section" style="margin-top:0;">
      <!-- 品牌视觉头图与原始 Logo -->
      <section class="brand-stellar-hero" style="margin-bottom:22px;">
        <div class="brand-stellar-orbit" aria-hidden="true"></div>
        <div class="brand-stellar-head">
          <div class="brand-stellar-identity">
            <img
              class="brand-stellar-logo"
              src="${escapeHtml(brand.logo)}"
              alt="${escapeHtml(brand.brandName)} 官方 Logo"
              width="72"
              height="72"
            />
            <div>
              <div class="brand-stellar-subline">${escapeHtml(brand.englishName)} · ${escapeHtml(brand.positioning)}</div>
              <h2 style="margin:0;font-size:1.7rem;color:#f8fafc;">${escapeHtml(brand.brandName)}</h2>
              <div class="tag-list" style="margin-top:8px;">
                <span class="badge badge-accent">官方自有品牌</span>
                <span class="badge">IPLC / IEPL 专线</span>
                <span class="badge">24 小时在线客服</span>
              </div>
            </div>
          </div>
          <div class="tag-list">
            ${
              hasOfficial
                ? `<a class="btn btn-stellar" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
                : ''
            }
            ${
              brand.telegramUrl
                ? `<a class="btn" href="${escapeHtml(brand.telegramUrl)}" target="_blank" rel="noopener noreferrer">Telegram：${escapeHtml(brand.telegramHandle)} ↗</a>`
                : ''
            }
            ${
              staticBrandHref
                ? `<a class="btn" href="${escapeHtml(staticBrandHref)}">独立品牌页 →</a>`
                : ''
            }
          </div>
        </div>
        <p class="brand-stellar-desc">${escapeHtml(brand.description)}</p>
      </section>

      <!-- 正式品牌介绍 -->
      <section class="section" style="margin-top:0;margin-bottom:28px;">
        <div class="plan-section-head">
          <h2>品牌介绍</h2>
          <p class="plan-section-sub">易上手 · 够稳定 · 可持续</p>
        </div>
        <div class="brand-intro-grid">
          ${brand.introParagraphs
            .map(
              (item) => `
            <div class="brand-intro-item">
              <h3>${escapeHtml(item.heading)}</h3>
              <p>${escapeHtml(item.content)}</p>
            </div>
          `,
            )
            .join('')}
        </div>
      </section>

      <!-- 第一部分：常规月付套餐（4 款） -->
      <section class="section" id="monthly-plans">
        <div class="plan-section-head">
          <h2>第一部分 · 常规月付套餐</h2>
          <p class="plan-section-sub">共 ${monthlyPlans.length} 款梯度流量方案 · 全程 IPLC 专线 · 所有节点 X1 倍率</p>
        </div>
        <div class="plan-grid-2">
          ${monthlyPlans.map((plan) => renderMonthlyPlanCard(plan, officialUrl)).join('')}
        </div>
      </section>

      <!-- 第二部分：年付限时套餐 -->
      <section class="section" id="annual-limited-plan">
        <div class="plan-section-head">
          <h2>第二部分 · 年付限时套餐</h2>
          <p class="plan-section-sub">年度特惠方案 · 独立计费展示</p>
        </div>
        ${annualPlans.map((plan) => renderAnnualLimitedCard(plan, officialUrl)).join('')}
      </section>

      <!-- 第三部分：独享私人专线 -->
      <section class="section" id="dedicated-plan">
        <div class="plan-section-head">
          <h2>第三部分 · 独享私人专线</h2>
          <p class="plan-section-sub">独立带宽资源 · 独立公网 IP · IEPL 专线链路 · 一人一线不共享</p>
        </div>
        ${dedicatedPlans.map((plan) => renderDedicatedPlanCard(plan, officialUrl)).join('')}
      </section>

      <!-- 第四部分：品牌服务与支持 -->
      <section class="section" id="brand-support">
        <div class="plan-section-head">
          <h2>第四部分 · 品牌服务与支持</h2>
          <p class="plan-section-sub">线路架构、多平台客户端与 24 小时客服支持</p>
        </div>
        <div class="grid-2">
          <div class="panel">
            <div class="panel-header">
              <h3 class="panel-title">多地区节点覆盖与 IPLC / IEPL 线路</h3>
            </div>
            <p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-secondary);">
              提供十几个国家及地区覆盖、近百个节点，节点复用率低，线路维护与调度精细。常规月付及年付限时套餐采用全程 <strong>IPLC 专线</strong>（最高可提供 2.5Gbps 速率）；独享私人专线采用 <strong>IEPL 专线链路</strong>与独立公网 IP。
            </p>
            <div class="tag-list">
              ${brand.nodeRegions.map((r) => `<span class="badge">${escapeHtml(r)}</span>`).join('')}
            </div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <h3 class="panel-title">多平台客户端支持</h3>
            </div>
            <p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-secondary);">
              支持电脑、手机、平板及路由器等多设备场景，常规套餐不限制同时在线客户端数量，兼容 Clash、Shadowrocket、Sing-box 等主流客户端。
            </p>
            <div class="tag-list" style="margin-bottom:12px;">
              ${brand.supportedClients.map((c) => `<span class="badge">${escapeHtml(c)}</span>`).join('')}
            </div>
            <div class="tag-list">
              <a class="btn btn-sm" href="#/clients">查看客户端配置资料库</a>
              <a class="btn btn-sm" href="#/validator">YAML 本地配置检查</a>
            </div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <h3 class="panel-title">24 小时在线客服与 Telegram 支持</h3>
            </div>
            <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-secondary);">
              提供 24 小时在线客服与高效工单响应，支持新手从下载安装到配置使用的全流程答疑，减少试错成本。
            </p>
            <div class="tag-list">
              <a class="btn btn-sm btn-primary" href="${escapeHtml(brand.telegramUrl)}" target="_blank" rel="noopener noreferrer">Telegram 客服：${escapeHtml(brand.telegramHandle)} ↗</a>
              <a class="btn btn-sm" href="#/faq">查看 FAQ 与排障说明</a>
            </div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <h3 class="panel-title">光年梯官方网站与免费诊断工具</h3>
            </div>
            <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-secondary);">
              所有套餐订阅均通过光年梯官方入口完成；随时可免费返回使用本工具箱的本地 YAML 检查、故障排查向导与 14 篇技术教程。
            </p>
            <div class="tag-list">
              <a class="btn btn-sm btn-stellar" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>
              <a class="btn btn-sm" href="#/troubleshoot">故障排查向导</a>
              <a class="btn btn-sm" href="./guides/index.html">技术教程中心</a>
            </div>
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
      ${escapeHtml(primaryBrand.brandDisclosure)}
    </div>
  `;

  if (configuredBrands.length === 0) {
    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">品牌服务</h1>
        <p class="page-subtitle">当前品牌资料待配置。</p>
      </div>
      ${disclosureBlock}
    `;
    return;
  }

  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">品牌服务 · ${escapeHtml(primaryBrand.brandName)}</h1>
      <p class="page-subtitle">
        ${escapeHtml(primaryBrand.englishName)} · ${escapeHtml(primaryBrand.positioning)} — 完整品牌介绍、六款官方套餐与技术支持入口。
      </p>
    </div>

    ${disclosureBlock}

    ${configuredBrands.map((b) => renderBrandSection(b)).join('')}
  `;
}
