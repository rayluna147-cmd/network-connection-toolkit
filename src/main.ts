import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';

import { initTheme, renderAppShell } from './components/shell';
import { renderBrandPage } from './pages/brand';
import { renderClientsPage } from './pages/clients';
import { renderFaqPage } from './pages/faq';
import { renderHomePage } from './pages/home';
import { renderDisclaimerPage, renderPrivacyPage } from './pages/legal';
import { renderTroubleshootPage } from './pages/troubleshoot';
import { renderValidatorPage } from './pages/validator';

type RouteId =
  | 'home'
  | 'validator'
  | 'troubleshoot'
  | 'clients'
  | 'brand'
  | 'faq'
  | 'privacy'
  | 'disclaimer';

function resolveRoute(): RouteId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  switch (raw) {
    case 'validator':
      return 'validator';
    case 'troubleshoot':
      return 'troubleshoot';
    case 'clients':
      return 'clients';
    case 'brand':
      return 'brand';
    case 'faq':
      return 'faq';
    case 'privacy':
      return 'privacy';
    case 'disclaimer':
      return 'disclaimer';
    default:
      return 'home';
  }
}

const ROUTE_TITLES: Record<RouteId, string> = {
  home: 'Network Connection Toolkit | 网络连接诊断工具箱',
  validator: 'Clash / Mihomo YAML 配置检查器 | Network Connection Toolkit',
  troubleshoot: '网络故障排查向导 | Network Connection Toolkit',
  clients: '客户端配置资料库 | Network Connection Toolkit',
  brand: '单一品牌服务展示与披露 | Network Connection Toolkit',
  faq: 'FAQ 与问题反馈 | Network Connection Toolkit',
  privacy: '隐私说明 | Network Connection Toolkit',
  disclaimer: '免责声明 | Network Connection Toolkit',
};

function renderCurrentRoute(): void {
  const appRoot = document.getElementById('app');
  if (!appRoot) return;

  const route = resolveRoute();
  document.title = ROUTE_TITLES[route];

  const pageRoot = renderAppShell(appRoot, route);

  switch (route) {
    case 'validator':
      renderValidatorPage(pageRoot);
      break;
    case 'troubleshoot':
      renderTroubleshootPage(pageRoot);
      break;
    case 'clients':
      renderClientsPage(pageRoot);
      break;
    case 'brand':
      renderBrandPage(pageRoot);
      break;
    case 'faq':
      renderFaqPage(pageRoot);
      break;
    case 'privacy':
      renderPrivacyPage(pageRoot);
      break;
    case 'disclaimer':
      renderDisclaimerPage(pageRoot);
      break;
    case 'home':
    default:
      renderHomePage(pageRoot);
      break;
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

initTheme();
window.addEventListener('hashchange', renderCurrentRoute);
renderCurrentRoute();
