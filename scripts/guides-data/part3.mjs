export const guidesPart3 = [
  {
    slug: 'windows-macos-linux-proxy-guide',
    cluster: '客户端知识',
    title: 'Windows / macOS 代理设置与 Linux 网络诊断命令全参考',
    metaDescription:
      '汇总 Windows 系统代理与 WinHTTP 重置、macOS 网络代理与端口/DNS 查询、Linux Shell 代理环境变量与 ss/ip/timedatectl 网络诊断命令。',
    keywords: ['Windows 代理设置', 'macOS 代理设置', 'Linux 网络诊断'],
    searchQuestion: 'Windows、macOS 和 Linux 三个平台在系统代理设置、终端代理环境变量及网络诊断命令上分别有哪些差异？',
    directAnswer:
      '三大桌面操作系统在代理机制与诊断工具上差异显著：Windows 区分 WinINet（图形界面系统代理）、WinHTTP（系统服务代理）与 UWP 回环限制，诊断命令以 `ping -n`、`netstat -ano`、`ipconfig`、`route print` 为主；macOS 通过系统网络偏好设置管理代理，诊断常用 `ping -c`、`lsof`、`scutil --dns`、`netstat -rn`；Linux 桌面环境与终端多依赖 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量，诊断推荐使用 `ss -ltnp`、`ip route`、`dig` 与 `timedatectl`。',
    principle: [
      '很多跨平台用户遇到网络排障失败，是因为直接把 Windows 教程里的 CMD 命令复制到了 macOS Terminal 或 Linux Shell（例如 `ping -n` 在 macOS/Linux 上参数含义完全不同，`findstr` 仅存在于 Windows），或者在 Windows 退出客户端后忽略了残留的系统代理开关。',
      '掌握三平台各自原生的只读诊断命令，可以在不安装额外检测软件、不修改系统关键配置的前提下，快速确认“直连连通性 → 监听端口 → DNS 解析 → 路由表”四层状态。',
    ],
    steps: [
      {
        title: 'Windows：系统代理排查、WinHTTP 检查与 PowerShell 临时代理',
        detail:
          '退出代理软件后若浏览器断网，先前往“设置 → 网络和 Internet → 代理”关闭残留开关；终端 CLI 如需临时走代理，在当前 PowerShell 会话设置环境变量即可。',
        code: `# 检查 WinHTTP 代理残留
netsh winhttp show proxy

# 当前 PowerShell 会话临时启用代理（替换 7890 为实际端口）
$env:HTTPS_PROXY="http://127.0.0.1:7890"
$env:HTTP_PROXY="http://127.0.0.1:7890"

# 绕过浏览器测试本地代理端口连通性
curl.exe -I -x http://127.0.0.1:7890 https://www.gstatic.com/generate_204`,
      },
      {
        title: 'macOS：网络代理检查与原生只读诊断命令',
        detail:
          '在“系统设置 → 网络 → 当前网络 → 详细信息 → 代理”核对 HTTP/HTTPS/SOCKS 代理端口，并在 Terminal 中按需使用原生命令核对端口与 DNS。',
        code: `# 检查本地 7890 端口监听进程
lsof -nP -iTCP:7890 -sTCP:LISTEN

# 查看当前生效 DNS 解析器
scutil --dns

# 查看内核路由表
netstat -rn`,
      },
      {
        title: 'Linux：终端代理变量与原生 ss / ip / timedatectl 诊断',
        detail:
          'Linux 服务器或桌面终端通常按会话配置 `export HTTPS_PROXY`，并推荐使用现代 `iproute2` 工具集（`ss`、`ip`）进行只读诊断。',
        code: `# 使用 ss 原生过滤检查 TCP 7890 监听端口
ss -ltnp 'sport = :7890'

# 查看主路由表
ip route show

# systemd 发行版查看时间同步（非 systemd 可选 chronyc tracking / ntpq -p）
timedatectl status`,
      },
    ],
    commonErrors: [
      '在 Windows PowerShell 中直接运行 `curl -I` 触发了 `Invoke-WebRequest` 别名导致参数报错（应使用 `curl.exe`）。',
      '在非 systemd 的 Linux 容器或发行版中执行 `timedatectl` 报错，未改用 `chronyc tracking` 或 `ntpq -p`。',
      '在终端设置了 `HTTPS_PROXY` 后关闭了代理客户端却忘记取消变量，导致同窗口内 `git` / `npm` 全部报连接被拒。',
    ],
    causesAndFixes: [
      {
        cause: 'Windows 浏览器正常但 Microsoft Store 等 UWP 应用无法联网',
        fix: '使用代理客户端内置的“UWP 回环豁免”工具放行目标应用，或改用 TUN 模式。',
      },
      {
        cause: 'Linux 执行 `ss -ltnp \'sport = :7890\'` 无输出',
        fix: '无输出可能表示端口未监听，也可能是客户端实际监听了 7897 等其他端口，请先核对配置文件中的端口数值。',
      },
    ],
    relatedTools: [
      { label: '交互式跨平台故障排查向导', href: '../../#/troubleshoot' },
      { label: '桌面端客户端资料库', href: '../../#/clients' },
    ],
    relatedSlugs: ['proxy-port-occupied-and-conflict-guide', 'tun-mode-vs-system-proxy-guide', 'clash-verge-rev-setup-guide'],
    faqs: [
      {
        q: '为什么要把 `ss -tlnp | grep :7890` 换成 `ss -ltnp \'sport = :7890\'`？',
        a: '使用 `ss` 原生过滤表达式可以精确匹配本机监听源端口 `7890`，避免 `grep :7890` 误匹配包含 `7890` 子串的其他端口号（例如 `17890` 或 `78901`），也更简洁规范。',
      },
      {
        q: '在终端如何取消已设置的临时代理环境变量？',
        a: 'Windows PowerShell 可执行 `Remove-Item Env:HTTP_PROXY,Env:HTTPS_PROXY -ErrorAction SilentlyContinue`；macOS / Linux Shell 可执行 `unset HTTP_PROXY HTTPS_PROXY ALL_PROXY`。',
      },
    ],
  },
  {
    slug: 'ios-android-proxy-clients-guide',
    cluster: '客户端知识',
    title: 'iOS 与 Android 代理客户端配置知识与常见断流排查',
    metaDescription:
      '系统整理 iOS（Shadowrocket、Stash、Quantumult X）与 Android（v2rayNG、Mihomo、sing-box）移动端代理客户端配置差异、OOM 断流与后台保活排障方法。',
    keywords: ['iOS 代理客户端知识', 'Android 代理客户端知识', 'Shadowrocket 断流', 'v2rayNG 后台断开'],
    searchQuestion: 'iOS 和 Android 代理客户端分别有哪些常见配置格式差异？手机息屏断流、自动断开或部分 App 无法联网该怎么排查？',
    directAnswer:
      '移动端代理依赖系统级 VPN 扩展接口（iOS 为 Network Extension，Android 为 VpnService），因此呈现出与桌面端截然不同的故障模式：iOS 上最常见的是规则集过大触发扩展内存上限（OOM）导致运行片刻自动断开，以及 VPN 描述文件异常；Android 上最常见的是手机厂商后台省电策略杀进程、系统“私人 DNS（DoT）”冲突，以及同时启用了多个 VPN 应用互相顶掉通道。',
    principle: [
      '在 iOS / iPadOS 中，所有代理客户端都必须通过 `NEPacketTunnelProvider` 网络扩展运行，苹果系统对该扩展进程施加了严格的内存硬上限。一旦用户在 Shadowrocket、Stash 或 Quantumult X 中叠加了过多大型广告拦截规则集、Geo 数据库或复杂脚本，扩展进程超出内存阈值就会被系统直接终止，表现为状态栏 VPN 图标突然消失。',
      '在 Android 中，操作系统同一时间只允许一个活跃的 `VpnService`，且各家定制 ROM（MIUI/HyperOS、ColorOS、OriginOS、HarmonyOS 等）会在锁屏几分钟后积极冻结或清理后台耗电应用，从而造成“前台正常、锁屏断流”。',
    ],
    steps: [
      {
        title: '确认客户端与订阅格式匹配，并仅通过官方渠道获取应用',
        detail:
          'iOS 端 Shadowrocket、Stash、Quantumult X 应仅通过官方 App Store 获取；其中 Stash 兼容 Clash YAML，Shadowrocket 常用通用订阅，Quantumult X 采用分段 Conf 格式。Android 端 v2rayNG / sing-box 请核对 GitHub 官方仓库发布页。',
      },
      {
        title: 'iOS 排查：精简规则集并核对 VPN 描述文件',
        detail:
          '若出现运行一段时间自动断开，停用非必需的大型规则集与冗余脚本；若开关无法打开，前往“设置 → 通用 → VPN 与设备管理”删除旧描述文件后重新授权，并关闭当前 Wi-Fi 的低数据模式。',
      },
      {
        title: 'Android 排查：关闭电池优化与冲突 VPN',
        detail:
          '进入系统“应用管理 → 目标客户端 → 电池/耗电管理”设为“无限制”，开启后台自启动并在多任务栏锁定卡片；确保未同时开启其他广告拦截 VPN 或企业 VPN。',
      },
      {
        title: '排查 Android 私人 DNS 与分应用代理名单',
        detail:
          '前往系统“网络和互联网 → 私人 DNS”暂时切换为“自动”或“关闭”做对照测试，并检查分应用代理名单与“绕过局域网地址”开关。',
      },
    ],
    commonErrors: [
      '在 iOS 上同时加载十余个大型远端 Rule-Set 和重写模块，导致频繁 OOM 闪退。',
      '把 Clash YAML 链接直接当作 Quantumult X 主配置导入，造成格式不兼容。',
      '在 Android 上安装来历不明的修改版 APK 或同时运行两个 VPN 工具。',
    ],
    causesAndFixes: [
      {
        cause: 'iOS 刚连上正常，浏览几分钟后状态栏 VPN 图标消失',
        fix: '极大概率触发 Network Extension 内存限制，精简规则集、关闭非必要脚本和图标缓存后复测。',
      },
      {
        cause: 'Android 锁屏几分钟后断流，亮屏切回客户端才恢复',
        fix: '在系统设置中取消该客户端的电池优化限制、允许后台高耗电并锁定后台任务。',
      },
    ],
    relatedTools: [
      { label: '查看 iOS / Android 客户端官方资料', href: '../../#/clients' },
      { label: '进入移动端故障排查向导', href: '../../#/troubleshoot' },
    ],
    relatedSlugs: ['dns-resolution-and-fakeip-guide', 'proxy-connection-timeout-troubleshooting', 'privacy-and-local-security-guide'],
    faqs: [
      {
        q: 'Shadowrocket、Stash 和 Quantumult X 怎么选？',
        a: '如果你在桌面端已经熟悉 Clash / Mihomo YAML 并希望直接复用配置与覆写，Stash 契合度更高；如果偏好轻量通用的订阅管理，Shadowrocket 上手快；如果需要精细的 HTTP 重写与网络调试能力，可考虑 Quantumult X。',
      },
      {
        q: '为什么开启代理后手机连不上家里路由器管理页或局域网 NAS？',
        a: '请检查客户端是否开启了“绕过局域网地址”（或在 YAML 规则中将 `192.168.0.0/16`、`10.0.0.0/8` 设为 `DIRECT`）。',
      },
    ],
  },
  {
    slug: 'proxy-rules-and-routing-guide',
    cluster: '网络技术知识',
    title: '代理规则与分流原理：Clash 规则配置与 MATCH 兜底实战',
    metaDescription:
      '系统讲解代理规则分流原理、Clash / Mihomo 常见规则类型（DOMAIN、DOMAIN-SUFFIX、IP-CIDR、GEOIP、RULE-SET、MATCH）的匹配优先级与避坑要点。',
    keywords: ['代理规则与分流原理', 'Clash 规则配置教程', 'MATCH 规则位置'],
    searchQuestion: '代理客户端是如何决定哪些网站走直连、哪些走代理的？编写 Clash / Mihomo rules 时有哪些必须遵守的顺序原则？',
    directAnswer:
      'Clash / Mihomo 的分流引擎遵循严格的“自上而下、首次命中即停止（First Match Wins）”原则。当一个网络请求到达内核时，引擎按 `rules` 列表从第 1 条开始依次匹配域名、IP 网段、地理位置或规则集，命中第一条符合条件的规则后立即交由对应策略组（或 `DIRECT` / `REJECT`）处理，不再继续往下匹配；最后的 `MATCH` 规则负责兜底处理所有未命中前述条件的流量。',
    principle: [
      '如果把 `mode` 设为 `global`（全局模式），所有流量都会绕道代理节点，不仅浪费流量额度，还会让本应直连的国内站点变慢；而 `rule`（规则模式）允许按目标域名或 IP 精细分流。',
      '规则按匹配成本与精确度可分为三类：① 纯域名规则（`DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`），无需触发额外 DNS 解析即可完成判断，速度最快；② IP 与地理规则（`IP-CIDR`、`IP-CIDR6`、`GEOIP`），若请求原本是域名且未加 `no-resolve`，引擎会先解析出 IP 再做比对；③ 兜底规则（`MATCH`），无条件命中所有剩余流量，因此永远只能放在列表最末尾。',
    ],
    steps: [
      {
        title: '按“精确覆写 → 局域网直连 → 域名规则 → 地理规则 → 兜底”排序',
        detail: '将你自己手动指定的特例域名（强制直连或强制代理）放在最顶部，确保优先级最高。',
        code: `rules:
  # 1. 局域网与本地回环优先直连
  - DOMAIN-SUFFIX,local,DIRECT
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve

  # 2. 自定义域名分流规则
  - DOMAIN-SUFFIX,example.com,PROXY

  # 3. 地理与兜底规则
  - GEOIP,CN,DIRECT
  - MATCH,PROXY`,
      },
      {
        title: '核对所有规则目标名是否存在于 proxy-groups 或内置策略',
        detail: '每一条规则的最终目标必须是已定义的策略组名、节点名，或内置的 `DIRECT`、`REJECT`、`REJECT-DROP`、`PASS`。',
      },
      {
        title: '在客户端 Connections 面板验证实际命中规则',
        detail: '访问目标站点后打开客户端 Connections 面板，查看该连接显示的 `Rule` 字段与出站链，确认与预期一致。',
      },
    ],
    commonErrors: [
      '把 `MATCH,PROXY` 写在 `rules` 列表前部，导致后面的直连规则永远无法生效。',
      '规则逗号误用了中文全角逗号 `，`，导致内核解析配置失败。',
      '规则目标名与策略组名差了一个空格或表情符号，引发 `rule target not found` 错误。',
    ],
    causesAndFixes: [
      {
        cause: '明明写了某域名直连规则，却依然走了代理',
        fix: '检查该规则上方是否存在更宽泛的规则提前命中（如 `DOMAIN-KEYWORD` 或误置的 `MATCH`），并确认客户端当前模式是 `rule` 而非 `global`。',
      },
      {
        cause: '国内网站变慢或无法打开',
        fix: '确认 `GEOIP,CN,DIRECT` 位于 `MATCH` 之前，且未在策略组中把直连规则误指向代理节点。',
      },
    ],
    relatedTools: [
      { label: '使用 YAML 检查器校验 rules 与 MATCH 位置', href: '../../#/validator' },
      { label: '排查连接成功但无法访问网络', href: '../../#/troubleshoot' },
    ],
    relatedSlugs: ['mihomo-config-structure-guide', 'clash-mihomo-yaml-validator-guide', 'dns-resolution-and-fakeip-guide'],
    faqs: [
      {
        q: '黑名单模式和白名单模式在 rules 上有什么区别？',
        a: '黑名单模式通常把常见需代理域名指向 `PROXY`，最后用 `MATCH,DIRECT` 兜底（默认直连）；白名单模式则把国内与局域网规则指向 `DIRECT`（如 `GEOIP,CN,DIRECT`），最后用 `MATCH,PROXY` 兜底（默认代理）。',
      },
      {
        q: '为什么在 rules 中修改了某条规则后没有立刻生效？',
        a: '客户端对已建立的长连接不会中途改道，同时浏览器可能缓存了旧连接或 DNS。重载配置后建议清理浏览器缓存并刷新页面，或断开旧连接再观察。',
      },
    ],
  },
  {
    slug: 'privacy-and-local-security-guide',
    cluster: '网络技术知识',
    title: '浏览器本地配置检查隐私说明与代理配置安全使用指南',
    metaDescription:
      '说明为什么不要向未知在线网站上传 Clash / Mihomo 配置文件与订阅链接，介绍 Network Connection Toolkit 纯本地解析机制及配置文件安全基线。',
    keywords: ['代理配置隐私保护', 'YAML 本地解析', '配置安全使用指南'],
    searchQuestion: '为什么不能随意把 Clash / Mihomo 配置文件或订阅链接粘贴到带后端的在线转换/检测网站？日常配置有哪些安全红线？',
    directAnswer:
      '一份完整的代理配置文件包含节点服务器地址、端口、密码、UUID、TLS 参数乃至账户专属订阅 Token，一旦上传到不可信的第三方服务器，就可能导致流量被盗用、账号凭证泄露或被记录访问习惯。安全做法是：仅使用纯浏览器本地运行、无后端上传的检查工具，在求助或提交 GitHub Issue 前务必脱敏，并关闭公网未鉴权的 `external-controller` 与 `allow-lan`。',
    principle: [
      'Network Connection Toolkit 从架构上采用“纯静态前端 + 浏览器本地内存计算”设计：YAML 语法解析（`js-yaml`）与结构检查逻辑全部打包在静态 JavaScript 中，直接运行在你的本地浏览器里。项目无后端数据库、无配置接收接口、无第三方行为追踪脚本，也不在浏览器控制台打印你的敏感配置内容。',
      '你可以在浏览器开发者工具（F12 → Network 面板）中随时核验：粘贴 YAML 并点击“执行检查”时，不会产生任何对外上传请求；刷新或关闭页面后，内存中的临时输入随即销毁。',
    ],
    steps: [
      {
        title: '提交 Issue 或分享排障日志前执行脱敏',
        detail: '使用占位域名 `example.invalid`、示例 IP `203.0.113.10` 和占位密码 `CHANGE_ME` 替换真实节点信息，删除任何包含 `token=` 或个人账号标识的订阅 URL。',
      },
      {
        title: '加固本地控制端口与局域网共享设置',
        detail: '将 `external-controller` 绑定到 `127.0.0.1:9090`；若确实需要绑定 `0.0.0.0`，务必配置强随机 `secret`；在咖啡馆、酒店等公共 Wi-Fi 下保持 `allow-lan: false`。',
      },
      {
        title: '仅从官方仓库或官方应用商店下载客户端',
        detail: '切勿安装来历不明的网盘安装包、第三方重打包客户端或不明企业签名包，避免恶意程序窃取订阅配置。',
      },
      {
        title: '手动核验诊断命令，不盲目运行来历不明的一键脚本',
        detail: '本工具箱提供的 Windows / macOS / Linux 诊断命令均为透明、只读的标准系统命令，仅供你理解用途后在本地手动执行，不会自动提权或修改系统时间。',
      },
    ],
    commonErrors: [
      '在 GitHub Issue 或公开论坛求助时直接把完整 `config.yaml` 或订阅链接整段贴出，导致订阅被爬虫抓走耗尽流量。',
      '在公共 Wi-Fi 环境下开启 `allow-lan: true` 且不设密码，使同网段他人可以蹭用本地代理端口。',
      '为了测试语法把真实配置粘贴到带有服务端日志记录的在线格式化网站。',
    ],
    causesAndFixes: [
      {
        cause: '不慎在公开场合泄露了订阅链接或节点密码',
        fix: '立即删除公开帖文，并登录你的服务提供方官方后台重置订阅链接/密码，随后在各设备重新导入新订阅。',
      },
      {
        cause: 'YAML 检查器提示 EXPOSED_CONTROLLER 或 ALLOW_LAN_NO_AUTH',
        fix: '将 `external-controller` 改回 `127.0.0.1:9090` 或补充强 `secret`，非必要时关闭 `allow-lan`。',
      },
    ],
    relatedTools: [
      { label: '使用零上传本地 YAML 检查器', href: '../../#/validator' },
      { label: '阅读完整隐私保护承诺', href: '../../#/privacy' },
    ],
    relatedSlugs: ['clash-mihomo-yaml-validator-guide', 'proxy-port-occupied-and-conflict-guide', 'ios-android-proxy-clients-guide'],
    faqs: [
      {
        q: '这个网站会使用 Cookie 或第三方统计追踪我的配置吗？',
        a: '不会。本站未植入第三方广告追踪脚本，仅在浏览器 `localStorage` 中保存一个非敏感键 `nct-theme`（记录深色/浅色主题偏好）。',
      },
      {
        q: '如何自行验证 YAML 检查器真的没有上传数据？',
        a: '打开浏览器开发者工具（F12）切换到 Network（网络）面板，清空记录后再粘贴 YAML 并点击检查，即可确认 0 条配置上传请求；此外本项目前端源码已在 GitHub 完全公开可供审计。',
      },
    ],
  },
];
