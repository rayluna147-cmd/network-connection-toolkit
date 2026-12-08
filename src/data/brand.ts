/**
 * 自有品牌「光年梯」集中配置数据库
 *
 * 规范说明：
 * 1. 本文件仅录入已确认的真实品牌资料、套餐价格、流量与权益，严禁虚构或修改价格与条款。
 * 2. 独享私人专线套餐仅展示已提供之 14 条权益，不自行补充未提供的退款规则或折扣政策。
 * 3. 所有订阅按钮统一使用官方入口，不编造分套餐独立链接。
 * 4. 所有页面（#/brand 与 /brands/guangnianti/）统一从此文件读取。
 */

export type PlanCategory = 'monthly' | 'annual-limited' | 'dedicated';

export interface BrandPlan {
  id: string;
  category: PlanCategory;
  name: string;
  priceAmount: string;
  priceUnit: string;
  price: string;
  traffic: string;
  billingCycle: string;
  badge?: string;
  notes: string;
  benefits: string[];
}

export interface BrandIntroBlock {
  heading: string;
  content: string;
}

export interface BrandServiceConfig {
  id: string;
  slug: string;
  enabled: boolean;
  brandName: string;
  englishName: string;
  positioning: string;
  brandSubline: string;
  officialUrl: string;
  logo: string;
  description: string;
  introParagraphs: BrandIntroBlock[];
  features: string[];
  plans: BrandPlan[];
  nodeRegions: string[];
  telegramHandle: string;
  telegramUrl: string;
  contactUrl: string;
  learnMoreLabel: string;
  ctaLabel: string;
  registerUrl: string;
  supportedClients: string[];
  serviceNotes: string;
  refundPolicy: string;
  brandDisclosure: string;
  lastVerifiedAt: string;
}

const GUANGNIANTI_OFFICIAL_URL = 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu';

const STANDARD_MONTHLY_BENEFITS: string[] = [
  '所有节点 X1 倍率，晚高峰不限速。',
  '季付及以上：按购买日起算，每 30 天自动重置及更新流量。',
  '全程 IPLC 专线，最高可提供 2.5Gbps 速率。',
  '原生 IP，解锁主流流媒体平台。',
  '支持解锁 ChatGPT、TikTok。',
  '不限制同时在线客户端数量，支持多设备使用。',
  '客服响应高效，工单处理及时。',
  '年付优惠：1 年付 8 折、2 年付 7 折、3 年付 6 折，可叠加优惠码享受折上折。',
  '节点地区：香港、台湾、日本、新加坡、马来西亚、美国等。',
  '不提供退款服务。',
];

const ANNUAL_LIMITED_BENEFITS: string[] = [
  '每月 50GB 流量。',
  '所有节点 X1 倍率，晚高峰不限速。',
  '按购买日起算，每 30 天自动重置及更新流量。',
  '全程 IPLC 专线，最高可提供 2.5Gbps 速率。',
  '原生 IP，解锁主流流媒体平台。',
  '支持解锁 ChatGPT、TikTok。',
  '不限制同时在线客户端数量。',
  '客服响应高效，工单处理及时。',
  '年付优惠：1 年付 8 折、2 年付 7 折、3 年付 6 折，可叠加优惠码享受折上折。',
  '节点地区：香港、台湾、日本、新加坡、马来西亚、美国等。',
  '不提供退款服务。',
];

const DEDICATED_LINE_BENEFITS: string[] = [
  '每月提供 500GB 私人专线独享流量。',
  '独立带宽资源、独立公网 IP，全程不与他人共享（非公共节点池）。',
  '采用 IEPL 专线链路，减少绕路与拥塞，跨境链路更稳定。',
  '支持高峰期稳定带宽，适合晚高峰追剧、会议、远程办公等重度场景。',
  '更低延迟与更少丢包，视频加载更快、网页打开更顺滑、下载更稳定。',
  '提供专线入口优化，国内连接更加顺手，掉线更少。',
  '适用于外贸、跨境电商、远程桌面、视频会议、AI 工具等高要求场景。',
  '支持 Netflix、Disney+、YouTube、TikTok 等主流平台。',
  '可用于解锁及使用 ChatGPT、Claude、Gemini 等 AI 服务。',
  '支持 Windows、macOS、iOS、Android 及路由器等多平台客户端，包括 Clash、Shadowrocket、Sing-box 等。',
  '提供专属配置与订阅，一人一线，节点信息更加干净、可控性更强。',
  '支持定制地区与节点数量，例如香港、日本、新加坡、美国、欧洲等。',
  '提供专属技术支持，包括配置指导、线路优化、问题排查等。',
  '适合对稳定性、隐私性、带宽保障有明确要求的用户。',
];

export const brandServices: BrandServiceConfig[] = [
  {
    id: 'guangnianti',
    slug: 'guangnianti',
    enabled: true,
    brandName: '光年梯',
    englishName: 'LIGHTYEAR LADDER',
    positioning: '高速网络连接服务',
    brandSubline: 'LIGHTYEAR LADDER · 高速网络连接服务',
    officialUrl: GUANGNIANTI_OFFICIAL_URL,
    logo: './assets/guangnianti-logo.svg',
    description:
      '光年梯是一款面向日常学习、影音娱乐与远程办公的高速网络加速服务，提供多地区优选节点与智能分流能力，坚持「易上手、够稳定、可持续」的服务理念。',
    introParagraphs: [
      {
        heading: '多场景高速网络加速',
        content:
          '光年梯是一款面向日常学习、影音娱乐与远程办公的高速网络加速服务，提供多地区优选节点与智能分流能力，帮助用户更稳定地访问海外网站与应用。',
      },
      {
        heading: '高峰期稳定与多设备覆盖',
        content:
          '光年梯注重连接成功率与高峰期体验，通过持续线路优化与节点维护，降低卡顿与掉线概率，同时支持多平台、多客户端使用，满足电脑、手机、平板等多设备场景。',
      },
      {
        heading: '易上手、够稳定、可持续',
        content:
          '光年梯坚持「易上手、够稳定、可持续」的服务理念，提供清晰的新手指引与问题排查建议，让新用户也能快速完成配置并获得顺畅体验。',
      },
      {
        heading: '低复用专线覆盖与精细调度',
        content:
          '作为主打稳定体验的专线网络服务，目前提供十几个国家及地区覆盖、近百个节点，节点复用率低，线路维护与调度更加精细，适合对稳定性要求较高的用户。',
      },
      {
        heading: '24 小时全流程在线答疑',
        content:
          '同时提供 24 小时在线客服，支持新手从下载安装到配置使用的全流程答疑，尽量减少用户的使用成本与试错成本。',
      },
    ],
    features: [
      '十几个国家及地区覆盖 · 近百个节点',
      'IPLC / IEPL 专线链路',
      '多平台多客户端支持',
      '24 小时在线客服',
    ],
    plans: [
      {
        id: 'gnt-entry',
        category: 'monthly',
        name: '光年梯入门版',
        priceAmount: '¥18',
        priceUnit: '/月',
        price: '¥18/月',
        traffic: '110GB / 月',
        billingCycle: '月付（支持季付/年付）',
        badge: '常规月付',
        notes: '每月 110GB 流量 · 全程 IPLC 专线 · 所有节点 X1 倍率',
        benefits: STANDARD_MONTHLY_BENEFITS,
      },
      {
        id: 'gnt-advanced',
        category: 'monthly',
        name: '光年梯晋级版',
        priceAmount: '¥34',
        priceUnit: '/月',
        price: '¥34/月',
        traffic: '220GB / 月',
        billingCycle: '月付（支持季付/年付）',
        badge: '常规月付',
        notes: '每月 220GB 流量 · 全程 IPLC 专线 · 所有节点 X1 倍率',
        benefits: STANDARD_MONTHLY_BENEFITS,
      },
      {
        id: 'gnt-pro',
        category: 'monthly',
        name: '光年梯专业版',
        priceAmount: '¥68',
        priceUnit: '/月',
        price: '¥68/月',
        traffic: '450GB / 月',
        billingCycle: '月付（支持季付/年付）',
        badge: '常规月付',
        notes: '每月 450GB 流量 · 全程 IPLC 专线 · 所有节点 X1 倍率',
        benefits: STANDARD_MONTHLY_BENEFITS,
      },
      {
        id: 'gnt-ultimate',
        category: 'monthly',
        name: '光年梯至尊版',
        priceAmount: '¥130',
        priceUnit: '/月',
        price: '¥130/月',
        traffic: '900GB / 月',
        billingCycle: '月付（支持季付/年付）',
        badge: '常规月付',
        notes: '每月 900GB 流量 · 全程 IPLC 专线 · 所有节点 X1 倍率',
        benefits: STANDARD_MONTHLY_BENEFITS,
      },
      {
        id: 'gnt-annual-limited',
        category: 'annual-limited',
        name: '年付限时套餐',
        priceAmount: '¥89',
        priceUnit: '/年',
        price: '¥89/年',
        traffic: '50GB / 月',
        billingCycle: '年付（每 30 天自动重置流量）',
        badge: '年付限时',
        notes: '年度周期计费 · 每月 50GB IPLC 专线流量 · 所有节点 X1 倍率',
        benefits: ANNUAL_LIMITED_BENEFITS,
      },
      {
        id: 'gnt-dedicated',
        category: 'dedicated',
        name: '独享私人专线节点',
        priceAmount: '¥680',
        priceUnit: '/月',
        price: '¥680/月',
        traffic: '500GB / 月',
        billingCycle: '月付（一人一线独享）',
        badge: 'IEPL 独享私人专线',
        notes: '独立带宽资源 · 独立公网 IP · IEPL 专线链路 · 支持定制地区与节点数量',
        benefits: DEDICATED_LINE_BENEFITS,
      },
    ],
    nodeRegions: ['香港', '台湾', '日本', '新加坡', '马来西亚', '美国', '欧洲（独享专线支持定制）'],
    telegramHandle: '@lightyearti',
    telegramUrl: 'https://t.me/lightyearti',
    contactUrl: 'https://t.me/lightyearti',
    learnMoreLabel: '了解光年梯',
    ctaLabel: '访问光年梯官网',
    registerUrl: GUANGNIANTI_OFFICIAL_URL,
    supportedClients: ['Windows', 'macOS', 'iOS', 'Android', '路由器', 'Clash', 'Shadowrocket', 'Sing-box'],
    serviceNotes:
      '常规月付套餐与年付限时套餐采用全程 IPLC 专线（最高 2.5Gbps、X1 倍率、晚高峰不限速）；独享私人专线节点采用 IEPL 专线链路，提供独立带宽资源与独立公网 IP，一人一线不共享。',
    refundPolicy: '常规月付套餐与年付限时套餐不提供退款服务（独享私人专线条款请以光年梯官网说明为准）。',
    brandDisclosure:
      '品牌说明：光年梯为本项目官方展示的自有高速网络连接服务品牌。本项目的开源诊断工具（YAML 配置检查器、故障排查向导、客户端资料库与技术教程）始终免费开放、浏览器本地运行。',
    lastVerifiedAt: '2026-12-08',
  },
];

export const primaryBrand: BrandServiceConfig = brandServices[0];

export function hasValidUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isBrandConfigured(brand: BrandServiceConfig): boolean {
  return Boolean(brand.brandName.trim() && brand.description.trim());
}

export function getEnabledBrands(): BrandServiceConfig[] {
  return brandServices.filter((b) => b.enabled);
}
