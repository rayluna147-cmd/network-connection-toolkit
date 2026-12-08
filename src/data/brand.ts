/**
 * 自有机场品牌服务集中配置（可扩展支持多个自有品牌）
 *
 * 规范说明：
 * 1. 本项目当前主推自有品牌为「光年梯」。
 * 2. 严禁擅自修改已确认的官方网站与注册入口参数。
 * 3. 尚未提供的真实套餐、价格、流量、节点地区、线路、测速与服务承诺必须保持空值（"" 或 []），严禁编造。
 * 4. 所有页面的品牌入口统一从此文件读取，禁止在多个页面重复硬编码。
 */

export interface BrandPlan {
  /** 套餐名称 */
  name: string;
  /** 真实价格（未提供时勿填写） */
  price: string;
  /** 流量额度 */
  traffic: string;
  /** 计费周期 */
  billingCycle: string;
  /** 真实补充说明（设备数、规则等） */
  notes: string;
}

export interface BrandServiceConfig {
  /** 唯一标识 */
  id: string;
  /** 品牌详情页路径 slug */
  slug: string;
  /** 是否启用展示 */
  enabled: boolean;
  /** 自有品牌名称 */
  brandName: string;
  /** 品牌英文/副标（用于视觉识别） */
  brandSubline: string;
  /** 官方网站 URL（须为 https:// 开头） */
  officialUrl: string;
  /** 品牌 Logo 相对路径 */
  logo: string;
  /** 客观品牌介绍 */
  description: string;
  /** 核心服务特点列表（仅填已核实信息，未提供时保持空数组） */
  features: string[];
  /** 真实套餐列表（未提供真实套餐数据时必须为空数组，严禁编造） */
  plans: BrandPlan[];
  /** 节点与线路资料列表（未提供真实数据时保持空数组，严禁编造） */
  nodeRegions: string[];
  /** 官方客服 / 联系入口 URL 或说明（未提供时保持空字符串） */
  contactUrl: string;
  /** 了解品牌按钮文案 */
  learnMoreLabel: string;
  /** 官方访问按钮文案 */
  ctaLabel: string;
  /** 官方注册入口 URL */
  registerUrl: string;
  /** 支持的客户端列表（未核实时保持空数组） */
  supportedClients: string[];
  /** 服务说明（未提供时保持空字符串） */
  serviceNotes: string;
  /** 退款政策（未提供时保持空字符串） */
  refundPolicy: string;
  /** 品牌归属与透明声明（明确为我方自有品牌官方展示） */
  brandDisclosure: string;
  /** 资料最后核对日期（格式 YYYY-MM-DD） */
  lastVerifiedAt: string;
}

const GUANGNIANTI_OFFICIAL_URL = 'https://gnt001.gntvipaff.cc/#/?code=3Nq3FpHu';

/**
 * 自有品牌注册表（当前主推品牌：光年梯；结构支持后续按需扩展）
 */
export const brandServices: BrandServiceConfig[] = [
  {
    id: 'guangnianti',
    slug: 'guangnianti',
    enabled: true,
    brandName: '光年梯',
    brandSubline: 'LIGHTYEAR LADDER · 星际光轨网络连接服务',
    officialUrl: GUANGNIANTI_OFFICIAL_URL,
    logo: './assets/guangnianti-logo.svg',
    description:
      '光年梯是本项目官方展示的自有网络连接服务品牌。本页面仅提供官方品牌介绍、客户端配合使用指南与真实官方入口；具体套餐、价格、流量与节点详情请直接以光年梯官方网站实时公示为准。',
    features: [],
    plans: [],
    nodeRegions: [],
    contactUrl: '',
    learnMoreLabel: '了解光年梯',
    ctaLabel: '访问光年梯官网',
    registerUrl: GUANGNIANTI_OFFICIAL_URL,
    supportedClients: [],
    serviceNotes: '',
    refundPolicy: '',
    brandDisclosure:
      '品牌说明：光年梯为本项目维护团队官方展示的自有网络服务品牌。本项目的开源诊断工具（YAML 配置检查器、故障排查向导、客户端资料库与技术教程）始终免费开放、纯浏览器本地运行，不强制使用任何商业服务。',
    lastVerifiedAt: '2026-12-08',
  },
];

export const primaryBrand: BrandServiceConfig = brandServices[0];

/**
 * 校验链接是否为有效的 http/https URL
 */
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

/**
 * 判断自有品牌核心基础信息是否已完成配置
 */
export function isBrandConfigured(brand: BrandServiceConfig): boolean {
  return Boolean(brand.brandName.trim() && brand.description.trim());
}

/**
 * 获取当前已启用的自有品牌列表
 */
export function getEnabledBrands(): BrandServiceConfig[] {
  return brandServices.filter((b) => b.enabled);
}
