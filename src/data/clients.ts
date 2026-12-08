export type PlatformTag = 'Windows' | 'macOS' | 'Linux' | 'iOS' | 'Android';

export interface OfficialResource {
  label: string;
  url: string;
  note?: string;
}

export interface ClientResource {
  id: string;
  name: string;
  category: 'GUI 客户端' | '代理内核' | '移动端客户端';
  status: '活跃维护' | '已更名 / 演进';
  platforms: PlatformTag[];
  summary: string;
  useCases: string[];
  configNotes: string[];
  configFormat: string;
  officialResources: OfficialResource[];
}

/**
 * 客户端知识资料库（可扩展）
 * 说明：仅收录经核实的官方仓库、官方文档或官方商店页面链接，不提供未经核实的第三方镜像或网盘下载。
 */
export const clientResources: ClientResource[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    category: 'GUI 客户端',
    status: '活跃维护',
    platforms: ['Windows', 'macOS', 'Linux'],
    summary:
      '基于 Tauri 构建的跨平台桌面端图形界面客户端，默认集成 Mihomo 内核，适合日常桌面代理管理与规则分流。',
    useCases: [
      'Windows / macOS / Linux 桌面端日常分流与系统代理管理',
      '支持订阅 Profile 覆盖脚本（Merge / Script）进行规则微调',
      '需要图形化切换 TUN 模式与查看实时连接日志的用户',
    ],
    configNotes: [
      '配置格式兼容 Clash / Mihomo YAML，常见入口端口为 mixed-port（默认 7897 或 7890）。',
      '启用 TUN 模式在 Windows 上需要安装 Service Mode（服务模式）或以管理员权限运行。',
      '如需自定义 DNS 或覆写规则，建议使用客户端自带的覆写（Override）功能，避免订阅更新覆盖本地修改。',
    ],
    configFormat: 'YAML (Clash / Mihomo)',
    officialResources: [
      {
        label: 'GitHub 官方仓库',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev',
      },
      {
        label: '官方文档站',
        url: 'https://www.clashverge.dev/',
      },
    ],
  },
  {
    id: 'mihomo',
    name: 'Mihomo',
    category: '代理内核',
    status: '活跃维护',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    summary:
      '原 Clash.Meta 演进而来的开源代理内核，支持多协议（VLESS、Hysteria2、TUIC、WireGuard 等）及丰富的规则与 DNS 能力。',
    useCases: [
      '作为 Clash Verge Rev、FlClash、Clash Meta for Android 等客户端的底层内核',
      'Linux 服务器、路由器（OpenWrt）或命令行环境直接运行 YAML 配置',
      '需要 Fake-IP、Sniffer 域名嗅探、Rule-Providers 等高级分流场景',
    ],
    configNotes: [
      '核心配置文件通常为 config.yaml，推荐使用本工具箱的 YAML 检查器先校验缩进与字段引用。',
      '开启 external-controller 时，若绑定 0.0.0.0 务必同时配置 secret，避免局域网/公网未授权访问。',
      '新协议字段（如 reality-opts、hysteria2）仅在较新内核版本中受支持，导入前请确认内核版本。',
    ],
    configFormat: 'YAML (Mihomo Schema)',
    officialResources: [
      {
        label: 'GitHub 官方仓库',
        url: 'https://github.com/MetaCubeX/mihomo',
      },
      {
        label: 'MetaCubeX 官方文档',
        url: 'https://wiki.metacubex.one/',
      },
    ],
  },
  {
    id: 'clash-meta',
    name: 'Clash Meta',
    category: '代理内核',
    status: '已更名 / 演进',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    summary:
      'MetaCubeX 社区在原 Clash 基础上扩展协议与分流能力形成的分支项目，现已正式更名为 Mihomo 继续维护。',
    useCases: [
      '排查旧教程或订阅模板中标注为 “Clash Meta” 的配置字段兼容性',
      '从旧版 Clash / Clash Meta 迁移到新版 Mihomo 内核时的资料参考',
    ],
    configNotes: [
      '现有订阅中标注的 “Clash Meta 配置” 绝大多数可直接用于 Mihomo 内核。',
      '遇到已废弃字段警告时，请对照 MetaCubeX 官方 Wiki 升级字段写法。',
      '建议新部署环境直接使用 Mihomo 官方发布版本，不再寻找已归档的旧二进制包。',
    ],
    configFormat: 'YAML (向 Mihomo 演进)',
    officialResources: [
      {
        label: 'Mihomo (原 Clash.Meta) 仓库',
        url: 'https://github.com/MetaCubeX/mihomo',
      },
      {
        label: 'MetaCubeX Wiki',
        url: 'https://wiki.metacubex.one/',
      },
    ],
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    category: 'GUI 客户端',
    status: '活跃维护',
    platforms: ['Windows', 'Linux', 'macOS'],
    summary:
      '开源桌面端代理管理客户端，支持 Xray-core、sing-box 等多种核心切换，适合需要灵活管理节点与路由规则的桌面用户。',
    useCases: [
      'Windows 桌面端主力客户端，支持 Xray 与 sing-box 双生态内核',
      '需要自定义路由规则集、分应用代理或本地混合端口的场景',
      '需要同时导入订阅链接与单个分享链接（vless://、vmess://、ss:// 等）',
    ],
    configNotes: [
      'v2rayN 主要管理节点列表与路由规则，不直接以 Clash YAML 作为原生主配置格式。',
      'Windows 下开启 TUN 模式时请确认已以管理员权限运行，且检查防火墙是否放行核心程序。',
      '若系统代理开启后浏览器无法联网，可排查本地端口占用或旧代理残留设置。',
    ],
    configFormat: '客户端 JSON / 订阅链接',
    officialResources: [
      {
        label: 'GitHub 官方仓库',
        url: 'https://github.com/2dust/v2rayN',
      },
    ],
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    category: '移动端客户端',
    status: '活跃维护',
    platforms: ['Android'],
    summary:
      'Android 平台经典的开源代理客户端，基于 Xray-core，界面简洁、占用较低，支持标准订阅与单节点导入。',
    useCases: [
      'Android 手机和平板设备的日常网络连接与分应用代理',
      '低资源占用环境下的稳定后台连接',
      '通过二维码或剪贴板快速导入单节点配置进行排障测试',
    ],
    configNotes: [
      'Android 上通过系统 VpnService 接管流量，请勿同时开启其他 VPN 应用以免冲突。',
      '在国产定制 Android 系统上，建议关闭电池优化并允许后台自启，防止锁屏断流。',
      '遇到部分国内应用走代理变慢时，可在设置中检查“绕过局域网及中国大陆地址”与分应用代理。',
    ],
    configFormat: '订阅链接 / Xray JSON / URI',
    officialResources: [
      {
        label: 'GitHub 官方仓库',
        url: 'https://github.com/2dust/v2rayNG',
      },
    ],
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    category: '移动端客户端',
    status: '活跃维护',
    platforms: ['iOS'],
    summary:
      'iOS / iPadOS 平台广泛使用的商业网络代理工具（俗称“小火箭”），支持多协议订阅、规则分流、本地 DNS 映射与模块扩展。',
    useCases: [
      'iPhone / iPad 上导入标准订阅链接与自定义分流规则',
      '需要按域名、IP CIDR、GEOIP 进行轻量规则分流的移动用户',
      '支持查看连接日志与节点延迟测试，便于定位移动端网络问题',
    ],
    configNotes: [
      '需通过非中国大陆地区 App Store 官方渠道购买下载，切勿安装来历不明的签名包。',
      '切换分流策略时注意区分“配置（规则）”、“代理（全局）”与“直连”模式。',
      '若出现已连接但无法打开网页，可检查系统日期时间是否准确、本地 DNS 设置及节点协议兼容性。',
    ],
    configFormat: 'Shadowrocket Conf / 通用订阅',
    officialResources: [
      {
        label: 'App Store 官方页面',
        url: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        note: '需对应地区 Apple ID 访问',
      },
    ],
  },
  {
    id: 'stash',
    name: 'Stash',
    category: '移动端客户端',
    status: '活跃维护',
    platforms: ['iOS', 'macOS'],
    summary:
      '面向 Apple 生态（iOS / macOS / tvOS）的商业网络工具，深度兼容 Clash / Mihomo YAML 配置语法与覆写机制。',
    useCases: [
      '希望在 iOS 与 macOS 上直接复用 Clash / Mihomo YAML 配置文件的用户',
      '需要使用覆写（Override）、规则集与 HTTP 抓包调试的高级用户',
    ],
    configNotes: [
      '虽然高度兼容 Clash YAML，但部分 Mihomo 最新实验性字段在不同 Stash 版本中可能存在差异。',
      '导入 YAML 前可先使用本工具箱检查基础语法、proxy-groups 引用与 rules 格式。',
      'iOS 端需通过官方 App Store 获取。',
    ],
    configFormat: 'YAML (Clash 兼容) / Override',
    officialResources: [
      {
        label: 'Stash 官方文档',
        url: 'https://stash.wiki/',
      },
      {
        label: 'App Store 官方页面',
        url: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
      },
    ],
  },
  {
    id: 'quantumult-x',
    name: 'Quantumult X',
    category: '移动端客户端',
    status: '活跃维护',
    platforms: ['iOS'],
    summary:
      '面向 iOS / iPadOS 的商业网络调试与代理工具，提供细粒度的策略组、分流规则、重写（Rewrite）与脚本能力。',
    useCases: [
      '需要精细规则分流、HTTP 重写与网络请求调试的 iOS 进阶用户',
      '管理多订阅源（server_remote）与远端分流规则（filter_remote）',
    ],
    configNotes: [
      '配置文件采用类 INI 分段格式（[general]、[dns]、[server_remote]、[filter_remote]），与 Clash YAML 不同。',
      '不要将 Clash YAML 直接当作 Quantumult X 主配置导入，需使用对应客户端专用订阅或配置模板。',
      '需通过官方 App Store 购买获取。',
    ],
    configFormat: 'Quantumult X Conf (分段配置)',
    officialResources: [
      {
        label: 'App Store 官方页面',
        url: 'https://apps.apple.com/us/app/quantumult-x/id1443988620',
      },
    ],
  },
  {
    id: 'flclash',
    name: 'FlClash',
    category: 'GUI 客户端',
    status: '活跃维护',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    summary:
      '基于 Flutter 与 Mihomo 内核构建的多平台开源代理客户端，桌面端与 Android 端保持一致的界面体验，适合需要多端统一操作习惯的用户。',
    useCases: [
      'Windows / macOS / Linux / Android 跨平台统一界面的 Clash / Mihomo YAML 订阅管理',
      '需要轻量切换规则模式、TUN 模式与覆写规则的日常分流场景',
    ],
    configNotes: [
      '配置格式兼容 Mihomo / Clash YAML，导入前可使用本工具箱的 YAML 检查器核对语法与引用关系。',
      'Android 端同样受限于系统 VpnService 机制，建议关闭电池优化并避免同时启用其他 VPN 应用。',
    ],
    configFormat: 'YAML (Clash / Mihomo)',
    officialResources: [
      {
        label: 'GitHub 官方仓库',
        url: 'https://github.com/chen08209/FlClash',
      },
    ],
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    category: '代理内核',
    status: '活跃维护',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'],
    summary:
      '新一代通用开源代理平台与内核，采用结构化 JSON 配置，支持全平台运行及现代传输协议（VLESS、Hysteria2、TUIC 等）。',
    useCases: [
      '跨平台统一内核部署（桌面端、移动端官方客户端、Linux 网关/路由器）',
      '需要高性能 TUN 栈、Rule-Set 二进制规则集（.srs）及现代 DNS 路由的用户',
      '开发者进行自定义网络代理与自动化配置生成',
    ],
    configNotes: [
      '原生配置格式为严格 JSON（不支持注释或尾随逗号），与 Clash YAML 架构不同。',
      '版本迭代较快，升级主版本时务必查阅官方 Migration 文档确认废弃字段变更。',
      '排查配置问题时，可使用命令行 `sing-box check -c config.json` 做原生校验。',
    ],
    configFormat: 'JSON (sing-box Schema)',
    officialResources: [
      {
        label: 'GitHub 官方仓库',
        url: 'https://github.com/SagerNet/sing-box',
      },
      {
        label: '官方文档',
        url: 'https://sing-box.sagernet.org/',
      },
    ],
  },
];
