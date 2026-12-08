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
  const ctaLabel = brand.ctaLabel.trim() || '访问光年梯官网';
  const learnMoreLabel = brand.learnMoreLabel.trim() || `了解${brand.brandName}`;
  const staticBrandHref = brand.slug ? `./brands/${brand.slug}/index.html` : '';

  return `
    <article class="section" style="margin-top:0;">
      <!-- 1 & 2. 品牌视觉、原创 Logo 与官方入口 -->
      <section class="brand-stellar-hero" style="margin-bottom:20px;">
        <div class="brand-stellar-orbit" aria-hidden="true"></div>
        <div class="brand-stellar-head">
          <div class="brand-stellar-identity">
            ${
              hasLogo
                ? `<img class="brand-stellar-logo" src="${escapeHtml(brand.logo)}" alt="${escapeHtml(brand.brandName)} 原创星际光轨 Logo" width="64" height="64" />`
                : ''
            }
            <div>
              <div class="brand-stellar-subline">${escapeHtml(brand.brandSubline || 'OFFICIAL BRAND')}</div>
              <h2 style="margin:0;font-size:1.6rem;color:#f8fafc;">${escapeHtml(brand.brandName)}</h2>
              <div class="tag-list" style="margin-top:6px;">
                <span class="badge badge-accent">本项目官方自有品牌</span>
                ${brand.lastVerifiedAt ? `<span class="badge">核对日期：${escapeHtml(brand.lastVerifiedAt)}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="tag-list">
            ${
              hasOfficial
                ? `<a class="btn btn-stellar" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
                : ''
            }
            ${
              hasRegister
                ? `<a class="btn" href="${escapeHtml(brand.registerUrl)}" target="_blank" rel="noopener noreferrer">官方注册入口 ↗</a>`
                : ''
            }
            ${
              staticBrandHref
                ? `<a class="btn" href="${escapeHtml(staticBrandHref)}">${escapeHtml(learnMoreLabel)}（完整独立页） →</a>`
                : ''
            }
          </div>
        </div>
        <p class="brand-stellar-desc">${escapeHtml(brand.description)}</p>
      </section>

      <!-- 3. 品牌服务概况与官方入口 -->
      <div class="grid-2" style="margin-bottom:18px;">
        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">品牌服务概况</h3>
            <span class="badge">以官网实时公示为准</span>
          </div>
          <p style="margin:0 0 12px;font-size:0.9rem;color:var(--text-secondary);">
            ${escapeHtml(brand.serviceNotes || '光年梯致力于提供简洁、稳定的网络连接体验。当前品牌资料模块仅展示经确认的官方入口，具体服务条款、可用特性与使用规则请访问光年梯官方网站查阅。')}
          </p>
          <div class="tag-list">
            ${
              hasOfficial
                ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
                : ''
            }
            ${
              hasRegister
                ? `<a class="btn btn-sm" href="${escapeHtml(brand.registerUrl)}" target="_blank" rel="noopener noreferrer">官方注册入口 ↗</a>`
                : ''
            }
          </div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">客户端使用说明</h3>
            <span class="badge">配套本地工具</span>
          </div>
          <p style="margin:0 0 12px;font-size:0.9rem;color:var(--text-secondary);">
            在光年梯官网获取对应客户端订阅后，如使用 Clash Verge Rev、Mihomo、FlClash 等 YAML 客户端，可先通过本工具箱的本地 YAML 检查器校验配置结构，遇到连接、DNS 或 TUN 异常可按动态排查向导逐步定位。
          </p>
          <div class="tag-list">
            <a class="btn btn-sm" href="#/validator">YAML 配置检查</a>
            <a class="btn btn-sm" href="#/clients">客户端资料库</a>
            <a class="btn btn-sm" href="./guides/clash-verge-rev-setup-guide/index.html">Clash Verge Rev 教程</a>
          </div>
        </section>
      </div>

      <!-- 4 & 5. 套餐资料区域 & 节点线路资料区域（未提供真实数据时诚实保留扩展位） -->
      <section class="doc-surface" style="margin-bottom:18px;">
        <h2>套餐资料展示区域</h2>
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
            : `
          <div class="doc-card">
            <p style="margin:0 0 10px;font-size:0.9rem;">
              <strong>套餐与价格待官方同步：</strong>为避免价格或流量信息过期产生误导，本页面不虚构套餐或价格数据。请直接前往光年梯官方网站查看当前实时套餐方案。
            </p>
            ${
              hasOfficial
                ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
                : ''
            }
          </div>
        `
        }

        <h2 style="margin-top:22px;">节点及线路资料区域</h2>
        ${
          brand.nodeRegions.length > 0
            ? `<div class="tag-list">${brand.nodeRegions.map((r) => `<span class="badge">${escapeHtml(r)}</span>`).join('')}</div>`
            : `
          <div class="doc-card">
            <p style="margin:0;font-size:0.9rem;">
              <strong>节点与线路资料扩展位：</strong>节点地区分布、协议支持与实时状态请以光年梯官网后台公示为准；本页面不展示未经核实的测速截图或虚构在线率承诺。
            </p>
          </div>
        `
        }

        <div class="grid-2" style="margin-top:18px;">
          <div class="doc-card">
            <h3 style="font-size:0.96rem;margin-bottom:6px;">退款政策与官方支持</h3>
            <p style="margin:0 0 6px;font-size:0.88rem;"><strong>退款政策：</strong>${escapeHtml(brand.refundPolicy || '请以光年梯官方网站最新服务条款为准。')}</p>
            <p style="margin:0;font-size:0.88rem;">
              <strong>官方客服：</strong>
              ${
                hasContactUrl
                  ? `<a href="${escapeHtml(brand.contactUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(brand.contactUrl)} ↗</a>`
                  : '请登录后通过光年梯官网工单或官方支持入口联系。'
              }
            </p>
          </div>
          <div class="doc-card">
            <h3 style="font-size:0.96rem;margin-bottom:6px;">常见问题</h3>
            <ul style="margin:0;padding-left:18px;font-size:0.86rem;">
              <li>本工具箱与光年梯是什么关系？光年梯为维护团队官方展示的自有品牌，工具箱全部诊断能力免费开放。</li>
              <li>订阅配置导入失败怎么办？先确认订阅格式与客户端匹配，再使用本地 YAML 检查器定位语法错误。</li>
            </ul>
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
      <strong>品牌归属说明：</strong>
      ${escapeHtml(primaryBrand.brandDisclosure)}
    </div>
  `;

  if (configuredBrands.length === 0) {
    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">品牌服务（自有品牌官方展示）</h1>
        <p class="page-subtitle">当前品牌资料待配置，请在 <code class="inline-code">src/data/brand.ts</code> 中补充真实信息。</p>
      </div>
      ${disclosureBlock}
    `;
    return;
  }

  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">品牌服务 · ${escapeHtml(primaryBrand.brandName)}</h1>
      <p class="page-subtitle">
        独立展示本项目官方自有品牌「${escapeHtml(primaryBrand.brandName)}」的介绍、官方访问与注册入口，以及配套客户端与诊断工具指引。
      </p>
    </div>

    ${disclosureBlock}

    ${configuredBrands.map((b) => renderBrandSection(b)).join('')}

    <section class="section grid-2">
      <div class="panel">
        <div class="panel-header">
          <h3 class="panel-title">用户服务与常见问题</h3>
        </div>
        <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-secondary);">
          如需了解本地配置校验、隐私保护说明或 GitHub 反馈流程，可查阅 FAQ 与隐私文档。
        </p>
        <div class="tag-list">
          <a class="btn btn-sm" href="#/faq">FAQ 与反馈入口</a>
          <a class="btn btn-sm" href="#/privacy">隐私保护说明</a>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header">
          <h3 class="panel-title">返回免费网络诊断工具</h3>
        </div>
        <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-secondary);">
          随时返回浏览器本地 YAML 配置检查器、动态分支故障排查向导与 14 篇技术教程。
        </p>
        <div class="tag-list">
          <a class="btn btn-sm btn-primary" href="#/validator">YAML 配置检查</a>
          <a class="btn btn-sm" href="#/troubleshoot">故障排查向导</a>
          <a class="btn btn-sm" href="#/clients">客户端资料库</a>
          <a class="btn btn-sm" href="./guides/index.html">技术教程中心</a>
        </div>
      </div>
    </section>
  `;
}
