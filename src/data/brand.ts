/**
 * 自有机场品牌服务集中配置（可扩展支持多个自有品牌）
 *
 * 规范说明：
 * 1. 本模块仅用于展示我方自有品牌的真实官方资料，不得表述为第三方机场或非官方品牌。
 * 2. 尚未提供真实官网链接、品牌名称或套餐数据时，必须保持空值（"" 或 []），严禁编造任何价格、流量、线路或用户评价。
 * 3. 所有页面的品牌入口统一从此文件读取，禁止在多个页面重复硬编码。
 * 4. brandServices 为数组结构，方便后续按需扩展多个自有品牌。
 *
 * 配置说明请参阅：docs/brand-configuration.md 与 docs/brand-information-needed.md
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
  /** 是否启用展示 */
  enabled: boolean;
  /** 自有品牌名称（未提供时保持空字符串） */
  brandName: string;
  /** 官方网站 URL（须为 https:// 开头，未提供时保持空字符串） */
  officialUrl: string;
  /** 品牌 Logo URL 或相对资源路径（可选，未提供时保持空字符串） */
  logo: string;
  /** 客观品牌介绍（未提供时保持空字符串） */
  description: string;
  /** 核心服务特点列表（仅填已核实信息，未提供时保持空数组） */
  features: string[];
  /** 真实套餐列表（未提供真实套餐数据时必须为空数组，严禁编造） */
  plans: BrandPlan[];
  /** 官方客服 / 联系入口 URL 或说明（未提供时保持空字符串） */
  contactUrl: string;
  /** 官方访问按钮文案 */
  ctaLabel: string;
  /** 官方注册入口 URL（可选，未提供时保持空字符串） */
  registerUrl: string;
  /** 支持的客户端列表（未核实时保持空数组） */
  supportedClients: string[];
  /** 服务说明（客观描述适用范围与使用须知） */
  serviceNotes: string;
  /** 退款政策（如实填写，未提供时保持空字符串） */
  refundPolicy: string;
  /** 品牌归属与透明声明（明确为我方自有品牌官方展示） */
  brandDisclosure: string;
  /** 资料最后核对日期（格式 YYYY-MM-DD，未配置时保持空字符串） */
  lastVerifiedAt: string;
}

/**
 * 自有品牌注册表（当前预留 1 个主品牌槽位，可扩展添加多个自有品牌）
 */
export const brandServices: BrandServiceConfig[] = [
  {
    id: 'primary-brand',
    enabled: true,
    brandName: '',
    officialUrl: '',
    logo: '',
    description: '',
    features: [],
    plans: [],
    contactUrl: '',
    ctaLabel: '访问官方网站',
    registerUrl: '',
    supportedClients: [],
    serviceNotes: '',
    refundPolicy: '',
    brandDisclosure:
      '品牌说明：本模块用于展示本项目维护团队自有网络服务品牌的官方信息。本项目的开源诊断工具与技术文档始终免费开放、纯本地运行，不强制使用任何商业服务。',
    lastVerifiedAt: '',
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
