import { escapeHtml } from './dom';
import { primaryNavItems, projectMeta } from '../data/site';

const THEME_STORAGE_KEY = 'nct-theme';

export function initTheme(): 'dark' | 'light' {
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  const theme: 'dark' | 'light' = saved === 'light' || saved === 'dark' ? saved : 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  return theme;
}

export function toggleTheme(): 'dark' | 'light' {
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next: 'dark' | 'light' = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage restriction errors
  }
  return next;
}

export function renderAppShell(root: HTMLElement, currentRoute: string): HTMLElement {
  const currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  root.innerHTML = `
    <div class="app-shell">
      <header class="site-header">
        <div class="header-inner">
          <a class="brand-mark" href="#/">
            <img src="./favicon.svg" alt="" width="26" height="26" />
            <span>${escapeHtml(projectMeta.repoName)}</span>
          </a>

          <nav class="nav-links" aria-label="主导航">
            ${primaryNavItems
              .map(
                (item) => `
              <a
                class="nav-link ${currentRoute === item.id ? 'active' : ''}"
                href="${item.href}"
              >${escapeHtml(item.label)}</a>
            `,
              )
              .join('')}
          </nav>

          <div class="header-actions">
            <button type="button" class="btn btn-sm" id="btn-theme-toggle" aria-label="切换深色或浅色模式">
              ${currentTheme === 'dark' ? '浅色模式' : '深色模式'}
            </button>
            <button
              type="button"
              class="btn btn-sm mobile-menu-btn"
              id="btn-mobile-menu"
              aria-expanded="false"
              aria-controls="mobile-nav-drawer"
            >菜单</button>
          </div>
        </div>
      </header>

      <nav class="mobile-nav" id="mobile-nav-drawer" aria-label="移动端导航">
        ${primaryNavItems
          .map(
            (item) => `
          <a
            class="nav-link ${currentRoute === item.id ? 'active' : ''}"
            href="${item.href}"
          >${escapeHtml(item.label)}</a>
        `,
          )
          .join('')}
      </nav>

      <main class="main-content" id="page-root"></main>

      <footer class="site-footer">
        <div class="footer-inner">
          <div>
            <strong>${escapeHtml(projectMeta.displayName)}</strong> · v${escapeHtml(projectMeta.version)} · 纯本地工具，不上传配置
          </div>
          <div class="footer-links">
            <a href="#/validator">YAML 检查</a>
            <a href="#/troubleshoot">故障排查</a>
            <a href="#/clients">客户端资料</a>
            <a href="./guides/index.html">技术教程</a>
            <a href="#/brand">品牌服务</a>
            <a href="#/faq">FAQ 与反馈</a>
            <a href="#/privacy">隐私说明</a>
            <a href="#/disclaimer">免责声明</a>
            <a href="${escapeHtml(projectMeta.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </footer>
    </div>
  `;

  const themeBtn = root.querySelector<HTMLButtonElement>('#btn-theme-toggle');
  themeBtn?.addEventListener('click', () => {
    const next = toggleTheme();
    themeBtn.textContent = next === 'dark' ? '浅色模式' : '深色模式';
  });

  const mobileBtn = root.querySelector<HTMLButtonElement>('#btn-mobile-menu');
  const mobileDrawer = root.querySelector<HTMLElement>('#mobile-nav-drawer');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer?.classList.toggle('open') ?? false;
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });

  const pageRoot = root.querySelector<HTMLElement>('#page-root');
  if (!pageRoot) {
    throw new Error('Failed to mount #page-root');
  }
  return pageRoot;
}
