import { escapeHtml } from './dom';
import { hasValidUrl, isBrandConfigured, primaryBrand } from '../data/brand';

export interface BrandCalloutOptions {
  contextTitle: string;
  contextHint: string;
  compact?: boolean;
}

/**
 * 统一渲染自然、克制的自有品牌服务入口卡片（集中读取 src/data/brand.ts）
 * - 统一 CTA：「了解光年梯」与「访问光年梯官网」
 * - 不遮挡工具结果、不使用弹窗、不虚构任何价格、套餐或测速
 */
export function renderBrandEntryCard(options: BrandCalloutOptions): string {
  const brand = primaryBrand;
  const configured = isBrandConfigured(brand);
  const officialValid = hasValidUrl(brand.officialUrl);
  const learnMoreLabel = brand.learnMoreLabel.trim() || `了解${brand.brandName || '品牌服务'}`;
  const ctaLabel = brand.ctaLabel.trim() || '访问官方网站';
  const brandPageHref = brand.slug ? `./brands/${brand.slug}/index.html` : '#/brand';

  if (options.compact) {
    return `
      <div class="brand-inline-entry" aria-label="光年梯品牌服务入口">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
            ${
              brand.logo
                ? `<img src="${escapeHtml(brand.logo)}" alt="${escapeHtml(brand.brandName)} Logo" width="36" height="36" style="border-radius:8px;flex-shrink:0;object-fit:contain;background:#0d1117;" />`
                : ''
            }
            <div style="min-width:0;">
              <div style="font-weight:600;font-size:0.9rem;">
                ${escapeHtml(options.contextTitle)}
                <span class="badge ${configured ? 'badge-accent' : 'badge-warn'}" style="margin-left:6px;">
                  ${configured ? escapeHtml(brand.brandName) : '待配置'}
                </span>
              </div>
              <p style="margin:4px 0 0;font-size:0.84rem;color:var(--text-secondary);">
                ${escapeHtml(options.contextHint)}
              </p>
            </div>
          </div>
          <div class="tag-list">
            <a class="btn btn-sm" href="${escapeHtml(brandPageHref)}">${escapeHtml(learnMoreLabel)}</a>
            ${
              configured && officialValid
                ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
                : ''
            }
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="brand-stellar-card">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          ${
            brand.logo
              ? `<img src="${escapeHtml(brand.logo)}" alt="${escapeHtml(brand.brandName)} Logo" width="48" height="48" style="border-radius:11px;object-fit:contain;background:#0d1117;border:1px solid rgba(125,211,252,0.35);" />`
              : ''
          }
          <div>
            <div style="font-family:var(--font-mono);font-size:0.74rem;color:#7dd3fc;letter-spacing:0.05em;">
              ${escapeHtml(brand.brandSubline || 'OFFICIAL BRAND')}
            </div>
            <h2 class="panel-title" style="color:#f8fafc;margin-top:2px;">${escapeHtml(options.contextTitle)}</h2>
          </div>
        </div>
        <span class="badge badge-accent">${configured ? `${escapeHtml(brand.brandName)} · 官方品牌` : '资料待配置'}</span>
      </div>
      <p style="margin:0 0 8px;font-size:0.9rem;">
        ${configured ? escapeHtml(brand.description) : escapeHtml(options.contextHint)}
      </p>
      <p style="margin:0 0 14px;font-size:0.81rem;color:#94a3b8;">
        ${escapeHtml(brand.brandDisclosure)}
      </p>
      <div class="tag-list">
        <a class="btn btn-sm" href="${escapeHtml(brandPageHref)}">${escapeHtml(learnMoreLabel)}</a>
        ${
          configured && officialValid
            ? `<a class="btn btn-sm btn-stellar" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
            : ''
        }
      </div>
    </div>
  `;
}
