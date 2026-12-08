/**
 * 单品牌机场服务展示模块配置（可扩展结构）
 *
 * 规范说明：
 * 1. 当前仅配置一个机场品牌，使用可扩展数组结构以便未来按需维护。
 * 2. 尚未获取真实核实资料的字段必须保持空值（"" 或 []），禁止编造价格、流量、测速数据或用户评价。
 * 3. affiliateUrl（推广链接）独立管理；为空时页面不会显示无效推广按钮。
 * 4. 所有商业合作/推广关系必须在 commercialDisclosure 中保持透明披露。
 *
 * 填写指南请参考：docs/brand-configuration.md 与 docs/brand-information-needed.md
 */

export interface BrandPlan {
  /** 套餐名称 */
  name: string;
  /** 真实价格（例如 "¥20 / 月"，未核实时勿填写） */
  price: string;
  /** 流量额度（例如 "100 GB / 月"） */
  traffic: string;
  /** 计费周期说明 */
  billingCycle: string;
  /** 补充说明（设备数、倍率说明等，仅填已核实信息） */
  notes: string;
}

export interface BrandServiceConfig {
  /** 唯一标识 */
  id: string;
  /** 是否在页面启用展示 */
  enabled: boolean;
  /** 品牌名称（待填写时留空） */
  name: string;
  /** 品牌介绍（待填写时留空） */
  description: string;
  /** 官方网站 URL（须为 https:// 开头，未提供时留空） */
  officialWebsite: string;
  /** 官方注册入口 URL（未提供时留空） */
  registerUrl: string;
  /** 商业推广链接 URL（独立字段，可随时单独修改；留空时不显示推广按钮） */
  affiliateUrl: string;
  /** 支持的客户端名称列表（未核实时留空数组） */
  supportedClients: string[];
  /** 套餐信息列表（未提供真实套餐数据时必须为空数组，严禁编造） */
  plans: BrandPlan[];
  /** 服务说明（客观描述服务范围、限制及使用须知） */
  serviceNotes: string;
  /** 退款政策（如实填写，未提供时留空） */
  refundPolicy: string;
  /** 客服入口（工单 URL、Telegram 客服或官方支持页，未提供时留空） */
  supportEntry: string;
  /** 商业推广关系披露（强制透明声明） */
  commercialDisclosure: string;
  /** 资料最后核对日期（例如 "2026-12-08"，未配置时留空） */
  lastVerifiedAt: string;
}

/**
 * 品牌数据注册表（当前仅包含 1 个主品牌槽位，结构支持后续扩展）
 */
export const brandServices: BrandServiceConfig[] = [
  {
    id: 'primary-brand',
    enabled: true,
    name: '',
    description: '',
    officialWebsite: '',
    registerUrl: '',
    affiliateUrl: '',
    supportedClients: [],
    plans: [],
    serviceNotes: '',
    refundPolicy: '',
    supportEntry: '',
    commercialDisclosure:
      '商业推广披露：本模块用于展示本项目维护者合作或推广的单一网络服务品牌。若通过本页面的推广链接完成注册或订阅，维护者可能会获得推广佣金。本项目的开源诊断工具与文档保持免费开放，与是否购买任何商业服务无关。',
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
 * 判断品牌核心基础信息是否已完成配置
 */
export function isBrandConfigured(brand: BrandServiceConfig): boolean {
  return Boolean(brand.name.trim() && brand.description.trim());
}
