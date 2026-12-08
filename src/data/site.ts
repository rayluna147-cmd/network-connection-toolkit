export interface ProjectMeta {
  repoName: string;
  displayName: string;
  version: string;
  tagline: string;
  description: string;
  githubOwner: string;
  githubProfileUrl: string;
  repoUrl: string;
  issuesUrl: string;
  discussionsUrl: string;
  pagesUrl: string;
  // Kept for backwards compatibility with existing imports
  repoUrlPlaceholder: string;
  issuesUrlPlaceholder: string;
  discussionsUrlPlaceholder: string;
}

const REPO_URL = 'https://github.com/rayluna147-cmd/network-connection-toolkit';

export const projectMeta: ProjectMeta = {
  repoName: 'network-connection-toolkit',
  displayName: 'Network Connection Toolkit',
  version: '2.2.0',
  tagline: '浏览器本地运行的 Clash / Mihomo YAML 配置检查、网络故障诊断与技术知识门户',
  description:
    '提供 Clash / Mihomo YAML 本地配置检查器、跨平台交互式网络故障排查向导、代理客户端资料库与网络技术专题文档。纯浏览器本地运行，不上传配置文件、不收集订阅内容。',
  githubOwner: 'rayluna147-cmd',
  githubProfileUrl: 'https://github.com/rayluna147-cmd',
  repoUrl: REPO_URL,
  issuesUrl: `${REPO_URL}/issues`,
  discussionsUrl: `${REPO_URL}/discussions`,
  pagesUrl: 'https://rayluna147-cmd.github.io/network-connection-toolkit/',
  repoUrlPlaceholder: REPO_URL,
  issuesUrlPlaceholder: `${REPO_URL}/issues`,
  discussionsUrlPlaceholder: `${REPO_URL}/discussions`,
};

export interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
}

export const primaryNavItems: NavItem[] = [
  { id: 'home', label: '首页', href: '#/' },
  { id: 'validator', label: 'YAML 检查', href: '#/validator' },
  { id: 'troubleshoot', label: '故障排查', href: '#/troubleshoot' },
  { id: 'clients', label: '客户端资料', href: '#/clients' },
  { id: 'guides', label: '技术教程', href: './guides/index.html' },
  { id: 'brand', label: '品牌服务', href: '#/brand' },
  { id: 'faq', label: 'FAQ', href: '#/faq' },
];
