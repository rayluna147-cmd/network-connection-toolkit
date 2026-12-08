import { renderBrandEntryCard } from '../components/brandBanner';
import { escapeHtml } from '../components/dom';
import { clientResources, type PlatformTag } from '../data/clients';

const PLATFORM_FILTERS: Array<'ALL' | PlatformTag> = [
  'ALL',
  'Windows',
  'macOS',
  'Linux',
  'iOS',
  'Android',
];

let selectedPlatform: 'ALL' | PlatformTag = 'ALL';
let clientSearch = '';

export function renderClientsPage(container: HTMLElement): void {
  const render = (): void => {
    const filtered = clientResources.filter((client) => {
      const platformOk =
        selectedPlatform === 'ALL' || client.platforms.includes(selectedPlatform);
      if (!platformOk) return false;
      if (!clientSearch.trim()) return true;
      const q = clientSearch.toLowerCase();
      return (
        client.name.toLowerCase().includes(q) ||
        client.summary.toLowerCase().includes(q) ||
        client.configFormat.toLowerCase().includes(q) ||
        client.platforms.some((p) => p.toLowerCase().includes(q))
      );
    });

    container.innerHTML = `
      <div class="page-header">
        <h1 class="page-title">客户端知识与配置资料库</h1>
        <p class="page-subtitle">
          覆盖主流开源内核与跨平台客户端的适用场景、配置格式说明及官方资源入口。所有链接仅指向经核实的官方仓库、文档站或应用商店页面。
        </p>
      </div>

      <div class="panel" style="margin-bottom:18px;padding:16px;">
        <div class="filter-bar" style="margin-bottom:12px;">
          ${PLATFORM_FILTERS.map(
            (pf) => `
            <button
              type="button"
              class="filter-pill ${selectedPlatform === pf ? 'active' : ''}"
              data-platform="${pf}"
            >${pf === 'ALL' ? '全部平台' : pf}</button>
          `,
          ).join('')}
        </div>
        <input
          type="search"
          id="client-search-input"
          class="input"
          placeholder="搜索客户端名称、配置格式（如 YAML、JSON、iOS）..."
          value="${escapeHtml(clientSearch)}"
        />
      </div>

      <div class="grid-2">
        ${
          filtered.length === 0
            ? '<div class="panel">未找到匹配的客户端资料，请尝试切换平台或清空搜索词。</div>'
            : filtered
                .map(
                  (c) => `
              <article class="panel" style="display:flex;flex-direction:column;gap:12px;">
                <div class="panel-header" style="margin-bottom:0;">
                  <div>
                    <h2 class="panel-title">${escapeHtml(c.name)}</h2>
                    <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">${escapeHtml(c.category)} · ${escapeHtml(c.configFormat)}</div>
                  </div>
                  <span class="badge ${c.status === '活跃维护' ? 'badge-pass' : 'badge-warn'}">${escapeHtml(c.status)}</span>
                </div>

                <div class="tag-list">
                  ${c.platforms.map((p) => `<span class="badge">${escapeHtml(p)}</span>`).join('')}
                </div>

                <p style="margin:0;font-size:0.9rem;color:var(--text-secondary);">${escapeHtml(c.summary)}</p>

                <div>
                  <div style="font-size:0.84rem;font-weight:600;margin-bottom:4px;">适用场景</div>
                  <ul style="margin:0;padding-left:18px;font-size:0.86rem;color:var(--text-secondary);">
                    ${c.useCases.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
                  </ul>
                </div>

                <div>
                  <div style="font-size:0.84rem;font-weight:600;margin-bottom:4px;">配置与排障提示</div>
                  <ul style="margin:0;padding-left:18px;font-size:0.86rem;color:var(--text-secondary);">
                    ${c.configNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
                  </ul>
                </div>

                <div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--border-subtle);display:flex;flex-wrap:wrap;gap:8px;">
                  ${c.officialResources
                    .map(
                      (res) => `
                    <a
                      class="btn btn-sm"
                      href="${escapeHtml(res.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="${escapeHtml(res.note || res.url)}"
                    >${escapeHtml(res.label)} ↗</a>
                  `,
                    )
                    .join('')}
                </div>
              </article>
            `,
                )
                .join('')
        }
      </div>
      <section class="section">
        ${renderBrandEntryCard({
          contextTitle: '客户端配套官方服务说明',
          contextHint:
            '了解我方自有品牌官方网络服务及其客户端支持清单（当前资料待配置，仅展示真实官方信息）。',
          compact: true,
        })}
      </section>
    `;

    container.querySelectorAll<HTMLButtonElement>('[data-platform]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedPlatform = (btn.dataset.platform as 'ALL' | PlatformTag) || 'ALL';
        render();
      });
    });

    const input = container.querySelector<HTMLInputElement>('#client-search-input');
    input?.addEventListener('input', () => {
      clientSearch = input.value;
      render();
      const refreshed = container.querySelector<HTMLInputElement>('#client-search-input');
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(clientSearch.length, clientSearch.length);
      }
    });
  };

  render();
}
