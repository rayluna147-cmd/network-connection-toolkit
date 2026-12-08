import fs from 'node:fs';
import path from 'node:path';
import { guidesPart1 } from './guides-data/part1.mjs';
import { guidesPart2 } from './guides-data/part2.mjs';
import { guidesPart3 } from './guides-data/part3.mjs';
import { guidesPart4 } from './guides-data/part4.mjs';

const SITE_ORIGIN = 'https://rayluna147-cmd.github.io/network-connection-toolkit';
const REPO_URL = 'https://github.com/rayluna147-cmd/network-connection-toolkit';
const OG_IMAGE = `${SITE_ORIGIN}/assets/social-preview.png`;
const TODAY = '2026-12-08';

const allGuides = [...guidesPart1, ...guidesPart2, ...guidesPart3, ...guidesPart4];
const guideMap = new Map(allGuides.map((g) => [g.slug, g]));

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderInlineCode(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

// Read primaryBrand state directly from src/data/brand.ts (Node 24 supports TS natively)
async function loadPrimaryBrand() {
  const brandMod = await import('../src/data/brand.ts');
  return {
    brand: brandMod.primaryBrand,
    configured: brandMod.isBrandConfigured(brandMod.primaryBrand),
    officialValid: brandMod.hasValidUrl(brandMod.primaryBrand.officialUrl),
  };
}

function renderHeader(rootRel, activeNav) {
  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand-mark" href="${rootRel}index.html">
          <img src="${rootRel}favicon.svg" alt="Network Connection Toolkit Logo" width="26" height="26" />
          <span>network-connection-toolkit</span>
        </a>
        <nav class="nav-links" aria-label="主导航">
          <a class="nav-link" href="${rootRel}index.html#/">首页</a>
          <a class="nav-link" href="${rootRel}index.html#/validator">YAML 检查</a>
          <a class="nav-link" href="${rootRel}index.html#/troubleshoot">故障排查</a>
          <a class="nav-link" href="${rootRel}index.html#/clients">客户端资料</a>
          <a class="nav-link ${activeNav === 'guides' ? 'active' : ''}" href="${rootRel}guides/index.html">技术教程</a>
          <a class="nav-link ${activeNav === 'brand' ? 'active' : ''}" href="${rootRel}brands/guangnianti/index.html">品牌服务</a>
          <a class="nav-link" href="${rootRel}index.html#/faq">FAQ</a>
        </nav>
        <div class="header-actions">
          <button type="button" class="btn btn-sm" id="btn-theme-toggle" aria-label="切换深色或浅色模式">浅色模式</button>
          <button type="button" class="btn btn-sm mobile-menu-btn" id="btn-mobile-menu" aria-expanded="false" aria-controls="mobile-nav-drawer">菜单</button>
        </div>
      </div>
    </header>
    <nav class="mobile-nav" id="mobile-nav-drawer" aria-label="移动端导航">
      <a class="nav-link" href="${rootRel}index.html#/">首页</a>
      <a class="nav-link" href="${rootRel}index.html#/validator">YAML 检查</a>
      <a class="nav-link" href="${rootRel}index.html#/troubleshoot">故障排查</a>
      <a class="nav-link" href="${rootRel}index.html#/clients">客户端资料</a>
      <a class="nav-link ${activeNav === 'guides' ? 'active' : ''}" href="${rootRel}guides/index.html">技术教程</a>
      <a class="nav-link ${activeNav === 'brand' ? 'active' : ''}" href="${rootRel}brands/guangnianti/index.html">品牌服务</a>
      <a class="nav-link" href="${rootRel}index.html#/faq">FAQ</a>
    </nav>
  `;
}

function renderFooter(rootRel) {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div><strong>Network Connection Toolkit</strong> · v2.3.0 · 纯本地运行，不上传配置文件</div>
        <div class="footer-links">
          <a href="${rootRel}index.html#/validator">YAML 检查</a>
          <a href="${rootRel}index.html#/troubleshoot">故障排查</a>
          <a href="${rootRel}index.html#/clients">客户端资料</a>
          <a href="${rootRel}guides/index.html">技术教程</a>
          <a href="${rootRel}brands/guangnianti/index.html">品牌服务（光年梯）</a>
          <a href="${rootRel}index.html#/faq">FAQ 与反馈</a>
          <a href="${rootRel}index.html#/privacy">隐私说明</a>
          <a href="${rootRel}index.html#/disclaimer">免责声明</a>
          <a href="${REPO_URL}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </footer>
  `;
}

function renderBrandBox(rootRel, brandInfo) {
  const { brand, configured, officialValid } = brandInfo;
  const learnMoreLabel = (brand.learnMoreLabel || '').trim() || '了解光年梯';
  const ctaLabel = (brand.ctaLabel || '').trim() || '访问光年梯官网';
  const brandHref = brand.slug ? `${rootRel}brands/${brand.slug}/index.html` : `${rootRel}index.html#/brand`;
  return `
    <section class="brand-stellar-card" style="margin-top:24px;" aria-label="光年梯品牌服务入口">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${rootRel}assets/guangnianti-logo.svg" alt="${escapeHtml(brand.brandName)} 官方 Logo" width="44" height="44" style="border-radius:10px;object-fit:contain;background:#0d1117;border:1px solid rgba(125,211,252,0.35);" />
          <div>
            <div style="font-family:var(--font-mono);font-size:0.74rem;color:#7dd3fc;">${escapeHtml(brand.brandSubline || 'OFFICIAL BRAND')}</div>
            <h2 class="panel-title" style="color:#f8fafc;margin-top:2px;">品牌服务 · ${escapeHtml(brand.brandName || '光年梯')}</h2>
          </div>
        </div>
        <span class="badge badge-accent">官方自有品牌</span>
      </div>
      <p style="margin:0 0 8px;font-size:0.9rem;color:#cbd5e1;">${escapeHtml(brand.description)}</p>
      <p style="margin:0 0 12px;font-size:0.81rem;color:#94a3b8;">${escapeHtml(brand.brandDisclosure)}</p>
      <div class="tag-list">
        <a class="btn btn-sm" href="${brandHref}">${escapeHtml(learnMoreLabel)}</a>
        ${
          configured && officialValid
            ? `<a class="btn btn-sm btn-stellar" href="${escapeHtml(brand.officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>`
            : ''
        }
      </div>
    </section>
  `;
}

const THEME_SCRIPT = `
  <script>
    (function () {
      var key = 'nct-theme';
      var saved = null;
      try { saved = localStorage.getItem(key); } catch (e) {}
      var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
      var btn = document.getElementById('btn-theme-toggle');
      if (btn) {
        btn.textContent = theme === 'dark' ? '浅色模式' : '深色模式';
        btn.addEventListener('click', function () {
          var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', next);
          btn.textContent = next === 'dark' ? '浅色模式' : '深色模式';
          try { localStorage.setItem(key, next); } catch (e) {}
        });
      }
      var mBtn = document.getElementById('btn-mobile-menu');
      var drawer = document.getElementById('mobile-nav-drawer');
      if (mBtn && drawer) {
        mBtn.addEventListener('click', function () {
          var open = drawer.classList.toggle('open');
          mBtn.setAttribute('aria-expanded', String(open));
        });
      }
    })();
  </script>
`;

const GUIDES_CSS = `/* Shared stylesheet for static SEO guide pages (aligned with main workbench tokens) */
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --radius-sm: 6px;
  --radius-md: 8px;
  --container-max: 1120px;
}
html[data-theme='dark'] {
  --bg-canvas: #0d1117;
  --bg-surface: #161b22;
  --bg-surface-elevated: #1c2128;
  --bg-code: #0b0f14;
  --bg-doc: #f6f8fa;
  --bg-doc-card: #ffffff;
  --text-primary: #e6edf3;
  --text-secondary: #9198a1;
  --text-muted: #6e7681;
  --text-doc-primary: #1f2328;
  --text-doc-secondary: #59636e;
  --border-default: #30363d;
  --border-subtle: #21262d;
  --border-doc: #d0d7de;
  --accent: #58a6ff;
  --accent-hover: #79c0ff;
  --accent-bg: rgba(88, 166, 255, 0.12);
  --accent-border: rgba(88, 166, 255, 0.35);
  --warn-bg: rgba(210, 153, 34, 0.12);
  --warn-border: rgba(210, 153, 34, 0.35);
  --warn-text: #d29922;
}
html[data-theme='light'] {
  --bg-canvas: #f6f8fa;
  --bg-surface: #ffffff;
  --bg-surface-elevated: #f3f4f6;
  --bg-code: #0d1117;
  --bg-doc: #ffffff;
  --bg-doc-card: #f6f8fa;
  --text-primary: #1f2328;
  --text-secondary: #59636e;
  --text-muted: #6e7781;
  --text-doc-primary: #1f2328;
  --text-doc-secondary: #59636e;
  --border-default: #d0d7de;
  --border-subtle: #e5e7eb;
  --border-doc: #d0d7de;
  --accent: #0969da;
  --accent-hover: #0550ae;
  --accent-bg: rgba(9, 105, 218, 0.08);
  --accent-border: rgba(9, 105, 218, 0.3);
  --warn-bg: #fff8c5;
  --warn-border: #eac54f;
  --warn-text: #9a6700;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-sans); background: var(--bg-canvas); color: var(--text-primary); line-height: 1.65; font-size: 15px; }
a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }
code, pre { font-family: var(--font-mono); }
.site-header { position: sticky; top: 0; z-index: 40; height: 60px; background: var(--bg-surface); border-bottom: 1px solid var(--border-default); }
.header-inner { max-width: var(--container-max); margin: 0 auto; height: 100%; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; gap: 14px; }
.brand-mark { display: inline-flex; align-items: center; gap: 10px; color: var(--text-primary); font-weight: 600; font-size: 0.95rem; white-space: nowrap; }
.brand-mark:hover { text-decoration: none; }
.nav-links { display: flex; align-items: center; gap: 4px; }
.nav-link { padding: 6px 10px; border-radius: var(--radius-sm); color: var(--text-secondary); font-size: 0.88rem; font-weight: 500; white-space: nowrap; }
.nav-link:hover { background: var(--bg-surface-elevated); color: var(--text-primary); text-decoration: none; }
.nav-link.active { background: var(--accent-bg); color: var(--accent); }
.header-actions { display: flex; align-items: center; gap: 8px; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 6px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-default); background: var(--bg-surface-elevated); color: var(--text-primary); font-size: 0.84rem; font-weight: 500; white-space: nowrap; cursor: pointer; text-decoration: none; }
.btn:hover { border-color: var(--text-muted); text-decoration: none; }
.btn-primary { background: var(--accent); border-color: var(--accent); color: #ffffff; }
.btn-sm { padding: 5px 10px; font-size: 0.82rem; }
.btn.mobile-menu-btn { display: none; }
.mobile-nav { display: none; background: var(--bg-surface); border-bottom: 1px solid var(--border-default); padding: 10px 20px 14px; }
.mobile-nav.open { display: flex; flex-direction: column; gap: 4px; }
.main-content { max-width: var(--container-max); margin: 0 auto; padding: 24px 20px 56px; }
.breadcrumb { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 0.84rem; color: var(--text-secondary); margin-bottom: 16px; }
.article-layout { display: grid; grid-template-columns: minmax(0, 1fr) 260px; gap: 20px; align-items: start; }
.article-layout > * { min-width: 0; max-width: 100%; }
.doc-surface { background: var(--bg-doc); color: var(--text-doc-primary); border: 1px solid var(--border-doc); border-radius: var(--radius-md); padding: 26px; }
.doc-surface h1 { margin: 0 0 12px; font-size: 1.65rem; line-height: 1.3; color: var(--text-doc-primary); }
.doc-surface h2 { margin: 26px 0 10px; font-size: 1.2rem; padding-bottom: 6px; border-bottom: 1px solid var(--border-doc); color: var(--text-doc-primary); }
.doc-surface h3 { margin: 16px 0 6px; font-size: 1rem; color: var(--text-doc-primary); }
.doc-surface p, .doc-surface li { color: var(--text-doc-secondary); }
.doc-surface a { color: #0969da; }
.doc-card { background: var(--bg-doc-card); border: 1px solid var(--border-doc); border-radius: var(--radius-sm); padding: 14px 16px; margin-bottom: 12px; }
.direct-answer { background: #eef6ff; border: 1px solid #b6d4fe; border-left: 4px solid #0969da; border-radius: var(--radius-sm); padding: 14px 16px; margin: 14px 0 20px; color: #1f2328; }
.toc-panel { position: sticky; top: 76px; background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 16px; }
.toc-panel h2 { margin: 0 0 10px; font-size: 0.92rem; color: var(--text-primary); }
.toc-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 0.84rem; }
.toc-list a { color: var(--text-secondary); }
.toc-list a:hover { color: var(--accent); }
.panel { background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 18px 20px; }
.panel-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--border-subtle); }
.panel-title { margin: 0; font-size: 1.02rem; }
.badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 999px; font-size: 0.75rem; font-family: var(--font-mono); border: 1px solid var(--border-default); background: var(--bg-surface-elevated); color: var(--text-secondary); }
.badge-accent { background: var(--accent-bg); border-color: var(--accent-border); color: var(--accent); }
.badge-warn { background: var(--warn-bg); border-color: var(--warn-border); color: var(--warn-text); }
.tag-list { display: flex; flex-wrap: wrap; gap: 8px; }
.inline-code { font-size: 0.85em; padding: 1px 6px; border-radius: 4px; background: #eff1f3; border: 1px solid #d0d7de; color: #1f2328; }
.code-block { margin: 10px 0 0; padding: 12px 14px; border-radius: var(--radius-sm); background: var(--bg-code); color: #e6edf3; border: 1px solid #30363d; font-size: 0.84rem; overflow-x: auto; max-width: 100%; line-height: 1.5; }
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.site-footer { border-top: 1px solid var(--border-default); background: var(--bg-surface); padding: 22px 20px; color: var(--text-secondary); font-size: 0.85rem; }
.footer-inner { max-width: var(--container-max); margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px; }
.footer-links { display: flex; flex-wrap: wrap; gap: 14px; }
.footer-links a { color: var(--text-secondary); }
.brand-stellar-hero { position: relative; overflow: hidden; border-radius: 10px; padding: 28px; border: 1px solid #2b3b55; background: radial-gradient(circle at 86% 18%, rgba(56, 189, 248, 0.18), transparent 44%), radial-gradient(circle at 14% 88%, rgba(167, 139, 250, 0.14), transparent 46%), linear-gradient(135deg, #0b1120 0%, #111b2e 55%, #0d1526 100%); color: #e6edf3; margin-bottom: 20px; }
.brand-stellar-orbit { position: absolute; right: -70px; top: -50px; width: 300px; height: 150px; border-radius: 50%; border: 1px solid rgba(125, 211, 252, 0.22); transform: rotate(-22deg); pointer-events: none; }
.brand-stellar-card { border-radius: var(--radius-md); padding: 20px; border: 1px solid #2b3b55; background: radial-gradient(circle at 92% 15%, rgba(56, 189, 248, 0.13), transparent 42%), linear-gradient(135deg, #0d1424 0%, #131e33 100%); color: #e6edf3; }
.btn-stellar { background: #38bdf8; border-color: #38bdf8; color: #082f49; font-weight: 600; }
.btn-stellar:hover { background: #7dd3fc; border-color: #7dd3fc; color: #082f49; }
.brand-intro-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.brand-intro-item { background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 16px 18px; }
.brand-intro-item h3 { margin: 0 0 6px; font-size: 0.96rem; color: var(--text-primary); }
.brand-intro-item p { margin: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.65; }
.plan-section-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px; margin: 26px 0 14px; }
.plan-section-head h2 { margin: 0; font-size: 1.22rem; }
.plan-section-sub { margin: 0; font-size: 0.86rem; color: var(--text-secondary); }
.plan-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: stretch; }
.plan-card { display: flex; flex-direction: column; background: var(--bg-surface); border: 1px solid var(--border-default); border-radius: var(--radius-md); padding: 20px; min-width: 0; }
.plan-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.plan-card-name { margin: 0; font-size: 1.1rem; font-weight: 700; }
.plan-price-row { display: flex; align-items: baseline; gap: 4px; margin: 4px 0 10px; }
.plan-price-amount { font-family: var(--font-mono); font-size: 2rem; font-weight: 800; line-height: 1.1; color: var(--accent); }
.plan-price-unit { font-size: 0.92rem; color: var(--text-secondary); font-weight: 500; }
.plan-meta-strip { display: flex; flex-wrap: wrap; gap: 8px; padding: 10px 12px; border-radius: var(--radius-sm); background: var(--bg-surface-elevated); border: 1px solid var(--border-subtle); margin-bottom: 14px; font-size: 0.84rem; }
.plan-benefits { margin: 0 0 18px; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; font-size: 0.86rem; color: var(--text-secondary); line-height: 1.55; }
.plan-benefits-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 24px; }
.plan-card-footer { margin-top: auto; padding-top: 14px; border-top: 1px solid var(--border-subtle); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.plan-annual-card { background: var(--bg-surface); border: 1px solid var(--accent-border); border-left: 4px solid var(--accent); border-radius: var(--radius-md); padding: 22px; }
.plan-dedicated-card { position: relative; overflow: hidden; border-radius: 10px; padding: 26px; border: 1px solid #38bdf8; background: radial-gradient(circle at 90% 12%, rgba(56, 189, 248, 0.16), transparent 44%), linear-gradient(135deg, #0b1222 0%, #111c33 58%, #0c1629 100%); color: #e6edf3; }
.plan-dedicated-card .plan-price-amount { color: #38bdf8; font-size: 2.25rem; }
.plan-dedicated-card .plan-price-unit, .plan-dedicated-card .plan-benefits { color: #cbd5e1; }
.plan-dedicated-card .plan-meta-strip { background: rgba(15, 23, 42, 0.72); border-color: #2b3b55; color: #e2e8f0; }
.plan-dedicated-card .plan-card-footer { border-top-color: #24344d; }
@media (max-width: 900px) { .plan-grid-2, .brand-intro-grid, .plan-benefits-2col { grid-template-columns: 1fr; } }
@media (max-width: 960px) {
  .nav-links { display: none; }
  .btn.mobile-menu-btn { display: inline-flex; }
  .article-layout, .grid-3 { grid-template-columns: 1fr; }
  .toc-panel { position: static; }
}
@media (max-width: 720px) {
  .header-inner { padding: 0 12px; gap: 8px; }
  .brand-mark { min-width: 0; font-size: 0.84rem; gap: 7px; }
  .brand-mark span { overflow: hidden; text-overflow: ellipsis; }
  .header-actions { flex-shrink: 0; gap: 6px; }
  .grid-2 { grid-template-columns: 1fr; }
  .main-content { padding: 18px 14px 44px; }
  .doc-surface { padding: 18px 15px; }
}
`;

const BRAND_CONTEXT_SLUGS = new Set([
  'clash-verge-rev-setup-guide',
  'ios-android-proxy-clients-guide',
  'proxy-protocols-comparison-guide',
]);

function renderGuidePage(guide) {
  const canonical = `${SITE_ORIGIN}/guides/${guide.slug}/`;
  const rootRel = '../../';

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: '网络技术教程', item: `${SITE_ORIGIN}/guides/` },
      { '@type': 'ListItem', position: 3, name: guide.title, item: canonical },
    ],
  };

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    inLanguage: 'zh-CN',
    datePublished: TODAY,
    dateModified: TODAY,
    author: { '@type': 'Organization', name: 'Network Connection Toolkit' },
    publisher: { '@type': 'Organization', name: 'Network Connection Toolkit' },
    mainEntityOfPage: canonical,
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const relatedGuides = guide.relatedSlugs
    .map((s) => guideMap.get(s))
    .filter(Boolean);

  return `<!doctype html>
<html lang="zh-CN" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(guide.title)} | Network Connection Toolkit</title>
    <meta name="description" content="${escapeHtml(guide.metaDescription)}" />
    <meta name="keywords" content="${escapeHtml(guide.keywords.join(', '))}" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/svg+xml" href="${rootRel}favicon.svg" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Network Connection Toolkit" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="og:title" content="${escapeHtml(guide.title)}" />
    <meta property="og:description" content="${escapeHtml(guide.metaDescription)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(guide.title)}" />
    <meta name="twitter:description" content="${escapeHtml(guide.metaDescription)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <link rel="stylesheet" href="../guides.css" />
    <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>
    <script type="application/ld+json">${JSON.stringify(articleLd)}</script>
    <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
  </head>
  <body>
    ${renderHeader(rootRel, 'guides')}
    <main class="main-content">
      <nav class="breadcrumb" aria-label="面包屑导航">
        <a href="${rootRel}index.html">首页</a>
        <span>/</span>
        <a href="../index.html">技术教程</a>
        <span>/</span>
        <span>${escapeHtml(guide.cluster)}</span>
      </nav>

      <div class="article-layout">
        <article class="doc-surface">
          <div class="tag-list" style="margin-bottom:10px;">
            <span class="badge">${escapeHtml(guide.cluster)}</span>
            <span class="badge">更新日期：${TODAY}</span>
            <span class="badge">纯本地工具配套文档</span>
          </div>
          <h1>${escapeHtml(guide.title)}</h1>

          <section id="search-question">
            <h2>搜索问题</h2>
            <p>${renderInlineCode(guide.searchQuestion)}</p>
            <div class="direct-answer">
              <strong>直接答案：</strong>${renderInlineCode(guide.directAnswer)}
            </div>
          </section>

          <section id="principle">
            <h2>原理解释</h2>
            ${guide.principle.map((p) => `<p>${renderInlineCode(p)}</p>`).join('\n')}
          </section>

          <section id="steps">
            <h2>操作步骤</h2>
            ${guide.steps
              .map(
                (st, idx) => `
              <div class="doc-card">
                <h3 style="margin-top:0;">${idx + 1}. ${escapeHtml(st.title)}</h3>
                <p style="margin:0;">${renderInlineCode(st.detail)}</p>
                ${st.code ? `<pre class="code-block"><code>${escapeHtml(st.code)}</code></pre>` : ''}
              </div>
            `,
              )
              .join('\n')}
          </section>

          <section id="common-errors">
            <h2>常见错误</h2>
            <ul>
              ${guide.commonErrors.map((e) => `<li>${renderInlineCode(e)}</li>`).join('\n')}
            </ul>
          </section>

          <section id="causes-fixes">
            <h2>故障原因与解决方法</h2>
            ${guide.causesAndFixes
              .map(
                (item) => `
              <div class="doc-card">
                <h3 style="margin-top:0;">现象 / 原因：${renderInlineCode(item.cause)}</h3>
                <p style="margin:0;"><strong>解决方法：</strong>${renderInlineCode(item.fix)}</p>
              </div>
            `,
              )
              .join('\n')}
          </section>

          <section id="related-tools">
            <h2>相关在线工具入口（浏览器本地运行）</h2>
            <div class="tag-list">
              ${guide.relatedTools
                .map((t) => `<a class="btn btn-primary btn-sm" href="${t.href}">${escapeHtml(t.label)} →</a>`)
                .join('\n')}
              ${
                BRAND_CONTEXT_SLUGS.has(guide.slug)
                  ? `<a class="btn btn-sm" href="${rootRel}brands/guangnianti/index.html">了解光年梯（官方配套品牌） →</a>`
                  : ''
              }
            </div>
          </section>

          <section id="faq">
            <h2>常见问题（FAQ）</h2>
            ${guide.faqs
              .map(
                (f) => `
              <div class="doc-card">
                <h3 style="margin-top:0;">${renderInlineCode(f.q)}</h3>
                <p style="margin:0;">${renderInlineCode(f.a)}</p>
              </div>
            `,
              )
              .join('\n')}
          </section>

          <section id="related-guides">
            <h2>关联知识链接</h2>
            <div class="grid-3">
              ${relatedGuides
                .map(
                  (rg) => `
                <a class="doc-card" href="../${rg.slug}/index.html" style="display:block;text-decoration:none;">
                  <div style="font-size:0.78rem;color:#59636e;margin-bottom:4px;">${escapeHtml(rg.cluster)}</div>
                  <div style="font-weight:600;font-size:0.88rem;color:#1f2328;">${escapeHtml(rg.title)}</div>
                </a>
              `,
                )
                .join('\n')}
            </div>
          </section>
        </article>

        <aside class="toc-panel" aria-label="文章目录">
          <h2>文章目录</h2>
          <ul class="toc-list">
            <li><a href="#search-question">1. 搜索问题与直接答案</a></li>
            <li><a href="#principle">2. 原理解释</a></li>
            <li><a href="#steps">3. 操作步骤</a></li>
            <li><a href="#common-errors">4. 常见错误</a></li>
            <li><a href="#causes-fixes">5. 故障原因与解决方法</a></li>
            <li><a href="#related-tools">6. 相关在线工具</a></li>
            <li><a href="#faq">7. 常见问题（FAQ）</a></li>
            <li><a href="#related-guides">8. 关联知识链接</a></li>
          </ul>
          <hr style="border:0;border-top:1px solid var(--border-subtle);margin:14px 0;" />
          <div class="tag-list">
            <a class="btn btn-sm btn-primary" style="width:100%;" href="${rootRel}index.html#/validator">YAML 配置检查</a>
            <a class="btn btn-sm" style="width:100%;" href="${rootRel}index.html#/troubleshoot">故障排查向导</a>
          </div>
        </aside>
      </div>
    </main>
    ${renderFooter(rootRel)}
    ${THEME_SCRIPT}
  </body>
</html>
`;
}

function renderGuidesHub(brandInfo) {
  const canonical = `${SITE_ORIGIN}/guides/`;
  const rootRel = '../';
  const clusters = ['Clash / Mihomo 配置', '网络故障排查', '客户端知识', '网络技术知识'];

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: '网络技术教程', item: canonical },
    ],
  };

  return `<!doctype html>
<html lang="zh-CN" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>网络技术知识与故障排查教程 | Network Connection Toolkit</title>
    <meta name="description" content="系统整理 Clash / Mihomo YAML 配置检查、代理连接超时排查、DNS 与 Fake-IP、TUN 模式、端口占用及 Windows/macOS/Linux/iOS/Android 客户端技术教程。" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/svg+xml" href="${rootRel}favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Network Connection Toolkit" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="og:title" content="网络技术知识与故障排查教程 | Network Connection Toolkit" />
    <meta property="og:description" content="12 篇独立静态网络诊断与 Clash / Mihomo 配置技术专题，配合浏览器本地检查工具使用。" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="stylesheet" href="./guides.css" />
    <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>
  </head>
  <body>
    ${renderHeader(rootRel, 'guides')}
    <main class="main-content">
      <nav class="breadcrumb" aria-label="面包屑导航">
        <a href="${rootRel}index.html">首页</a>
        <span>/</span>
        <span>网络技术教程</span>
      </nav>

      <section class="panel" style="margin-bottom:22px;">
        <div class="tag-list" style="margin-bottom:8px;">
          <span class="badge badge-accent">共 ${allGuides.length} 篇独立静态专题</span>
          <span class="badge">可被搜索引擎直接索引</span>
        </div>
        <h1 style="margin:0 0 8px;font-size:1.65rem;">网络技术知识与故障排查教程中心</h1>
        <p style="margin:0 0 14px;color:var(--text-secondary);">
          围绕 Clash / Mihomo 配置验证、网络故障排查、代理客户端使用与底层网络原理整理的独立技术文档，每篇均直连对应的浏览器本地诊断工具。
        </p>
        <div class="tag-list">
          <a class="btn btn-primary btn-sm" href="${rootRel}index.html#/validator">打开 YAML 配置检查器</a>
          <a class="btn btn-sm" href="${rootRel}index.html#/troubleshoot">打开交互式故障排查向导</a>
          <a class="btn btn-sm" href="${rootRel}index.html#/clients">浏览客户端资料库</a>
        </div>
      </section>

      ${clusters
        .map((cluster) => {
          const items = allGuides.filter((g) => g.cluster === cluster);
          return `
            <section style="margin-bottom:24px;">
              <h2 style="margin:0 0 12px;font-size:1.15rem;">${escapeHtml(cluster)}</h2>
              <div class="grid-3">
                ${items
                  .map(
                    (g) => `
                  <a class="panel" href="./${g.slug}/index.html" style="display:block;text-decoration:none;">
                    <div class="tag-list" style="margin-bottom:8px;">
                      <span class="badge">${escapeHtml(g.cluster)}</span>
                    </div>
                    <h3 style="margin:0 0 8px;font-size:0.96rem;color:var(--text-primary);line-height:1.45;">${escapeHtml(g.title)}</h3>
                    <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(g.metaDescription)}</p>
                  </a>
                `,
                  )
                  .join('\n')}
              </div>
            </section>
          `;
        })
        .join('\n')}

      ${renderBrandBox(rootRel, brandInfo)}
    </main>
    ${renderFooter(rootRel)}
    ${THEME_SCRIPT}
  </body>
</html>
`;
}

function render404Page() {
  return `<!doctype html>
<html lang="zh-CN" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 页面未找到 | Network Connection Toolkit</title>
    <meta name="robots" content="noindex" />
    <link rel="icon" type="image/svg+xml" href="/network-connection-toolkit/favicon.svg" />
    <style>
      body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif; background: #0d1117; color: #e6edf3; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 20px; }
      .box { max-width: 560px; width: 100%; background: #161b22; border: 1px solid #30363d; border-radius: 10px; padding: 28px; }
      h1 { margin: 0 0 10px; font-size: 1.5rem; }
      p { margin: 0 0 18px; color: #9198a1; font-size: 0.94rem; line-height: 1.6; }
      .links { display: flex; flex-wrap: wrap; gap: 10px; }
      a { display: inline-flex; padding: 7px 14px; border-radius: 6px; border: 1px solid #30363d; background: #1c2128; color: #e6edf3; text-decoration: none; font-size: 0.88rem; }
      a.primary { background: #58a6ff; border-color: #58a6ff; color: #ffffff; }
    </style>
  </head>
  <body>
    <main class="box">
      <h1>404 · 页面未找到</h1>
      <p>你访问的页面路径不存在或已移动。请从下方入口返回 Network Connection Toolkit 在线诊断工具或技术教程中心。</p>
      <div class="links">
        <a class="primary" href="/network-connection-toolkit/">返回首页</a>
        <a href="/network-connection-toolkit/#/validator">YAML 配置检查</a>
        <a href="/network-connection-toolkit/#/troubleshoot">网络故障排查</a>
        <a href="/network-connection-toolkit/guides/">技术教程中心</a>
      </div>
    </main>
  </body>
</html>
`;
}

function renderRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

function renderGuangniantiBrandPage(brandInfo) {
  const { brand } = brandInfo;
  const canonical = `${SITE_ORIGIN}/brands/guangnianti/`;
  const rootRel = '../../';
  const officialUrl = brand.officialUrl;
  const ctaLabel = brand.ctaLabel || '访问光年梯官网';
  const monthlyPlans = brand.plans.filter((p) => p.category === 'monthly');
  const annualPlans = brand.plans.filter((p) => p.category === 'annual-limited');
  const dedicatedPlans = brand.plans.filter((p) => p.category === 'dedicated');

  const faqs = [
    {
      q: '光年梯与 Network Connection Toolkit 是什么关系？',
      a: '光年梯是本项目官方展示的自有高速网络连接服务品牌。本项目的 YAML 配置检查器、跨平台故障排查向导与 14 篇技术教程始终免费开放、纯浏览器本地运行。',
    },
    {
      q: '常规月付套餐、年付限时套餐与独享私人专线有什么区别？',
      a: '常规月付套餐（入门版 ¥18/月、晋级版 ¥34/月、专业版 ¥68/月、至尊版 ¥130/月）与年付限时套餐（¥89/年、每月 50GB）采用全程 IPLC 专线；独享私人专线节点（¥680/月、每月 500GB）采用 IEPL 专线链路、独立带宽与独立公网 IP，一人一线不共享。',
    },
    {
      q: '遇到下载安装或客户端配置问题如何联系客服？',
      a: '光年梯提供 24 小时在线客服与高效工单支持，并可通过 Telegram @lightyearti 获取帮助，也可结合本工具箱的本地 YAML 检查器与故障排查向导定位配置问题。',
    },
  ];

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: '品牌服务 · 光年梯', item: canonical },
    ],
  };

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '光年梯官方品牌介绍、套餐价格与服务入口 | Network Connection Toolkit',
    description: brand.description,
    url: canonical,
    inLanguage: 'zh-CN',
    dateModified: TODAY,
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const renderMonthlyHtml = (plan) => `
    <article class="plan-card" data-plan-id="${escapeHtml(plan.id)}">
      <div class="plan-card-head">
        <div>
          <h3 class="plan-card-name">${escapeHtml(plan.name)}</h3>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:2px;">${escapeHtml(plan.billingCycle)}</div>
        </div>
        <span class="badge badge-accent">${escapeHtml(plan.badge || '常规月付')}</span>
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
        ${plan.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
      </ul>
      <div class="plan-card-footer">
        <span style="font-size:0.8rem;color:var(--text-muted);">官方直达订阅</span>
        <a class="btn btn-primary" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">立即订阅 ↗</a>
      </div>
    </article>
  `;

  const renderAnnualHtml = (plan) => `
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
        <span><strong>年度价格：</strong>${escapeHtml(plan.price)}</span>
        <span>·</span>
        <span><strong>每月流量：</strong>${escapeHtml(plan.traffic)}</span>
        <span>·</span>
        <span>按购买日起算每 30 天自动重置流量</span>
      </div>
      <ul class="plan-benefits plan-benefits-2col">
        ${plan.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
      </ul>
      <div class="plan-card-footer">
        <span style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(plan.notes)}</span>
        <a class="btn btn-primary" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">立即订阅 ↗</a>
      </div>
    </article>
  `;

  const renderDedicatedHtml = (plan) => `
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
        ${plan.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
      </ul>
      <div class="plan-card-footer">
        <span style="font-size:0.84rem;color:#94a3b8;">一人一线专属配置与订阅 · 详情以光年梯官网为准</span>
        <a class="btn btn-stellar" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">立即订阅 ↗</a>
      </div>
    </article>
  `;

  return `<!doctype html>
<html lang="zh-CN" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>光年梯官方品牌介绍、套餐价格与服务入口 | Network Connection Toolkit</title>
    <meta name="description" content="光年梯（LIGHTYEAR LADDER）高速网络连接服务官方介绍页：完整展示常规月付套餐、¥89/年限时套餐、¥680/月 IEPL 独享私人专线节点及 24 小时在线客服。" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/svg+xml" href="${rootRel}favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Network Connection Toolkit" />
    <meta property="og:locale" content="zh_CN" />
    <meta property="og:title" content="光年梯官方品牌介绍、套餐价格与服务入口 | Network Connection Toolkit" />
    <meta property="og:description" content="光年梯高速网络连接服务官方品牌介绍、六款官方套餐价格与 24 小时在线客服入口。" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="光年梯官方品牌介绍、套餐价格与服务入口 | Network Connection Toolkit" />
    <meta name="twitter:description" content="光年梯高速网络连接服务官方介绍、IPLC/IEPL 套餐详情与 Telegram 客服。" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <link rel="stylesheet" href="${rootRel}guides/guides.css" />
    <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>
    <script type="application/ld+json">${JSON.stringify(webPageLd)}</script>
    <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
  </head>
  <body>
    ${renderHeader(rootRel, 'brand')}
    <main class="main-content">
      <nav class="breadcrumb" aria-label="面包屑导航">
        <a href="${rootRel}index.html">首页</a>
        <span>/</span>
        <span>品牌服务</span>
        <span>/</span>
        <span>光年梯</span>
      </nav>

      <!-- 品牌视觉与 Logo -->
      <section class="brand-stellar-hero">
        <div class="brand-stellar-orbit" aria-hidden="true"></div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;position:relative;z-index:1;">
          <div style="display:flex;align-items:center;gap:16px;min-width:0;">
            <img src="${rootRel}assets/guangnianti-logo.svg" alt="光年梯官方 Logo" width="72" height="72" style="border-radius:14px;object-fit:contain;background:#0d1117;border:1px solid rgba(125,211,252,0.35);flex-shrink:0;" />
            <div>
              <div style="font-family:var(--font-mono);font-size:0.76rem;color:#7dd3fc;letter-spacing:0.06em;margin-bottom:4px;">${escapeHtml(brand.englishName)} · ${escapeHtml(brand.positioning)}</div>
              <h1 style="margin:0;font-size:1.75rem;color:#f8fafc;">${escapeHtml(brand.brandName)}</h1>
              <div class="tag-list" style="margin-top:8px;">
                <span class="badge badge-accent">官方自有品牌</span>
                <span class="badge">IPLC / IEPL 专线</span>
                <span class="badge">24 小时在线客服</span>
              </div>
            </div>
          </div>
          <div class="tag-list">
            <a class="btn btn-stellar" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>
            <a class="btn" href="${escapeHtml(brand.telegramUrl)}" target="_blank" rel="noopener noreferrer">Telegram：${escapeHtml(brand.telegramHandle)} ↗</a>
          </div>
        </div>
        <p style="position:relative;z-index:1;margin:16px 0 0;color:#cbd5e1;font-size:0.95rem;max-width:780px;">
          ${escapeHtml(brand.description)}
        </p>
      </section>

      <!-- 品牌介绍 -->
      <section>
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

      <!-- 第一部分：常规月付套餐 -->
      <section id="monthly-plans">
        <div class="plan-section-head">
          <h2>第一部分 · 常规月付套餐</h2>
          <p class="plan-section-sub">共 ${monthlyPlans.length} 款梯度流量方案 · 全程 IPLC 专线 · 所有节点 X1 倍率</p>
        </div>
        <div class="plan-grid-2">
          ${monthlyPlans.map(renderMonthlyHtml).join('')}
        </div>
      </section>

      <!-- 第二部分：年付限时套餐 -->
      <section id="annual-limited-plan">
        <div class="plan-section-head">
          <h2>第二部分 · 年付限时套餐</h2>
          <p class="plan-section-sub">年度特惠方案 · 每月 50GB 流量</p>
        </div>
        ${annualPlans.map(renderAnnualHtml).join('')}
      </section>

      <!-- 第三部分：独享私人专线 -->
      <section id="dedicated-plan">
        <div class="plan-section-head">
          <h2>第三部分 · 独享私人专线</h2>
          <p class="plan-section-sub">独立带宽资源 · 独立公网 IP · IEPL 专线链路 · 一人一线不共享</p>
        </div>
        ${dedicatedPlans.map(renderDedicatedHtml).join('')}
      </section>

      <!-- 第四部分：品牌服务与支持 -->
      <section id="brand-support">
        <div class="plan-section-head">
          <h2>第四部分 · 品牌服务与支持</h2>
          <p class="plan-section-sub">多地区节点覆盖、IPLC / IEPL 线路与 24 小时客服</p>
        </div>
        <div class="grid-2" style="margin-bottom:22px;">
          <div class="panel">
            <div class="panel-header"><h3 class="panel-title">多地区节点覆盖与 IPLC / IEPL 线路</h3></div>
            <p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-secondary);">
              提供十几个国家及地区覆盖、近百个节点，节点复用率低。常规月付及年付限时套餐采用全程 <strong>IPLC 专线</strong>（最高可提供 2.5Gbps 速率）；独享私人专线采用 <strong>IEPL 专线链路</strong>与独立公网 IP。
            </p>
            <div class="tag-list">${brand.nodeRegions.map((r) => `<span class="badge">${escapeHtml(r)}</span>`).join('')}</div>
          </div>

          <div class="panel">
            <div class="panel-header"><h3 class="panel-title">多平台客户端支持</h3></div>
            <p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-secondary);">
              支持电脑、手机、平板及路由器等多设备场景，常规套餐不限制同时在线客户端数量，兼容 Clash、Shadowrocket、Sing-box 等主流客户端。
            </p>
            <div class="tag-list" style="margin-bottom:12px;">${brand.supportedClients.map((c) => `<span class="badge">${escapeHtml(c)}</span>`).join('')}</div>
            <div class="tag-list">
              <a class="btn btn-sm" href="${rootRel}index.html#/clients">客户端资料库</a>
              <a class="btn btn-sm" href="${rootRel}index.html#/validator">YAML 配置检查</a>
            </div>
          </div>

          <div class="panel">
            <div class="panel-header"><h3 class="panel-title">24 小时在线客服与 Telegram 支持</h3></div>
            <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-secondary);">
              提供 24 小时在线客服与高效工单响应，支持新手从下载安装到配置使用的全流程答疑。
            </p>
            <div class="tag-list">
              <a class="btn btn-sm btn-primary" href="${escapeHtml(brand.telegramUrl)}" target="_blank" rel="noopener noreferrer">Telegram：${escapeHtml(brand.telegramHandle)} ↗</a>
              <a class="btn btn-sm" href="${rootRel}index.html#/faq">FAQ 与反馈</a>
            </div>
          </div>

          <div class="panel">
            <div class="panel-header"><h3 class="panel-title">官方网站入口与免费诊断工具</h3></div>
            <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-secondary);">
              所有套餐均通过光年梯官方网站统一订阅，本工具箱的免费诊断与 14 篇技术教程始终独立开放。
            </p>
            <div class="tag-list">
              <a class="btn btn-sm btn-stellar" href="${escapeHtml(officialUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ctaLabel)} ↗</a>
              <a class="btn btn-sm" href="${rootRel}index.html#/troubleshoot">故障排查向导</a>
              <a class="btn btn-sm" href="${rootRel}guides/index.html">技术教程中心</a>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <article class="doc-surface">
        <section id="faq">
          <h2 style="margin-top:0;">常见问题（FAQ）</h2>
          ${faqs
            .map(
              (f) => `
            <div class="doc-card">
              <h3 style="margin-top:0;">${escapeHtml(f.q)}</h3>
              <p style="margin:0;">${escapeHtml(f.a)}</p>
            </div>
          `,
            )
            .join('\n')}
        </section>
      </article>
    </main>
    ${renderFooter(rootRel)}
    ${THEME_SCRIPT}
  </body>
</html>
`;
}

function renderSitemapXml() {
  const urls = [
    { loc: `${SITE_ORIGIN}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${SITE_ORIGIN}/guides/`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${SITE_ORIGIN}/brands/guangnianti/`, priority: '0.8', changefreq: 'weekly' },
    ...allGuides.map((g) => ({
      loc: `${SITE_ORIGIN}/guides/${g.slug}/`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
}

async function main() {
  const brandInfo = await loadPrimaryBrand();
  const publicDir = path.resolve('public');
  const guidesDir = path.join(publicDir, 'guides');
  fs.mkdirSync(guidesDir, { recursive: true });

  fs.writeFileSync(path.join(guidesDir, 'guides.css'), GUIDES_CSS, 'utf8');
  fs.writeFileSync(path.join(guidesDir, 'index.html'), renderGuidesHub(brandInfo), 'utf8');

  for (const guide of allGuides) {
    const dir = path.join(guidesDir, guide.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), renderGuidePage(guide), 'utf8');
  }

  const brandDir = path.join(publicDir, 'brands', 'guangnianti');
  fs.mkdirSync(brandDir, { recursive: true });
  fs.writeFileSync(path.join(brandDir, 'index.html'), renderGuangniantiBrandPage(brandInfo), 'utf8');

  fs.writeFileSync(path.join(publicDir, '404.html'), render404Page(), 'utf8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), renderRobotsTxt(), 'utf8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), renderSitemapXml(), 'utf8');

  console.log(
    `[SEO] Generated ${allGuides.length} static guide pages, guides/index.html, brands/guangnianti/index.html, 404.html, robots.txt, and sitemap.xml (${allGuides.length + 3} URLs).`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
