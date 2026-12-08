import { escapeHtml } from './dom';
import { hasValidUrl, isBrandConfigured, primaryBrand } from '../data/brand';

export interface BrandCalloutOptions {
  contextTitle: string;
  contextHint: string;
  compact?: boolean;
}

/**
 * 统一渲染自然、克制的自有品牌服务入口卡片（集中读取 src/data/brand.ts）
 * - 不遮挡工具结果、不使用弹窗、不虚构任何价格或评价
 * - 未配置官网链接时仅导向 #/brand 查看待配置状态，不渲染无效外部按钮
 */
export function renderBrandEntryCard(options: BrandCalloutOptions): string {
  const brand = primaryBrand;
  const configured = isBrandConfigured(brand);
  const officialValid = hasValidUrl(brand.officialUrl);
  const ctaLabel = brand.ctaLabel.trim() || '访问官方网站';

  if (options.compact) {
    return `
      <div class="brand-inline-entry" aria-label="自有品牌服务入口">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:0.9rem;">
              ${escapeHtml(options.contextTitle)}
              <span class="badge ${configured ? 'badge-accent' : 'badge-warn'}" style="margin-left:6px;">
                ${configured ? escapeHtml(brand.brandName) : '自有品牌待配置'}
              </span>
            </div>
            <p style="margin:4px 0 0;font-size:0.84rem;color:var(--text-secondary);">
              ${
                configured
                  ? escapeHtml(brand.description)
                  : escapeHtml(options.contextHint)
              }
            </p>
          </div>
          <div class="tag-list">
            <a class="btn btn-sm" href="#/brand">查看品牌服务</a>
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
    <div class="panel">
      <div class="panel-header">
        <h2 class="panel-title">${escapeHtml(options.contextTitle)}</h2>
        <span class="badge ${configured ? 'badge-accent' : 'badge-warn'}">${configured ? escapeHtml(brand.brandName) : '自有品牌资料待配置'}</span>
      </div>
      <p style="margin:0 0 10px;font-size:0.9rem;color:var(--text-secondary);">
        ${
          configured
            ? `${escapeHtml(brand.brandName)}：${escapeHtml(brand.description)}`
            : escapeHtml(options.contextHint)
        }
      </p>
      <p style="margin:0 0 14px;font-size:0.82rem;color:var(--text-muted);">
        ${escapeHtml(brand.brandDisclosure)}
      </p>
      <div class="tag-list">
        <a class="btn btn-sm" href="#/brand">查看品牌服务详情</a>
        ${
          configured && officialValid
            ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
            : ''
        }
      </div>
    </div>
  `;
}
