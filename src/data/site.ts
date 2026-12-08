export interface ProjectMeta {
  repoName: string;
  displayName: string;
  version: string;
  tagline: string;
  description: string;
  repoUrlPlaceholder: string;
  issuesUrlPlaceholder: string;
  discussionsUrlPlaceholder: string;
}

export const projectMeta: ProjectMeta = {
  repoName: 'network-connection-toolkit',
  displayName: 'Network Connection Toolkit',
  version: '1.0.0',
  tagline: '浏览器本地运行的网络连接诊断工具箱',
  description:
    '提供 Clash / Mihomo YAML 配置检查、交互式网络故障排查向导与主流代理客户端配置资料库。所有检查均在浏览器本地执行，不上传配置、不收集订阅内容。',
  // GitHub repository URLs for rayluna147-cmd/network-connection-toolkit
  repoUrlPlaceholder: 'https://github.com/rayluna147-cmd/network-connection-toolkit',
  issuesUrlPlaceholder: 'https://github.com/rayluna147-cmd/network-connection-toolkit/issues',
  discussionsUrlPlaceholder:
    'https://github.com/rayluna147-cmd/network-connection-toolkit/discussions',
};

export interface NavItem {
  id: string;
  label: string;
  hash: string;
}

export const primaryNavItems: NavItem[] = [
  { id: 'home', label: '首页', hash: '#/' },
  { id: 'validator', label: 'YAML 配置检查', hash: '#/validator' },
  { id: 'troubleshoot', label: '网络故障排查', hash: '#/troubleshoot' },
  { id: 'clients', label: '客户端资料库', hash: '#/clients' },
  { id: 'brand', label: '品牌服务', hash: '#/brand' },
  { id: 'faq', label: 'FAQ 与反馈', hash: '#/faq' },
];
