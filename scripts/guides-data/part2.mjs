export const guidesPart2 = [
  {
    slug: 'dns-resolution-and-fakeip-guide',
    cluster: '网络故障排查',
    title: 'DNS 解析异常、工作原理与 Fake-IP 冲突排查完全指南',
    metaDescription:
      '深入解析 DNS 工作原理、ERR_NAME_NOT_RESOLVED 常见原因、Clash/Mihomo Fake-IP 虚拟地址（198.18.x.x）冲突处理与跨平台 DNS 缓存清理命令。',
    keywords: ['DNS 解析异常', 'DNS 工作原理', 'Fake-IP 冲突', 'ERR_NAME_NOT_RESOLVED'],
    searchQuestion: '开启或关闭代理后频繁出现 ERR_NAME_NOT_RESOLVED、域名无法解析或解析返回 198.18.x.x 导致软件异常，该如何定位和修复？',
    directAnswer:
      'DNS 解析异常通常分为两类：一类是“全部域名无法解析”，多由客户端退出后网卡残留无效本地 DNS（如 127.0.0.1 / 198.18.0.2）或上游 `dns.nameserver` 不可达造成；另一类是“仅部分应用异常且解析返回 198.18.x.x”，这是 Clash / Mihomo Fake-IP 模式的特征，只需将受影响的域名加入 `fake-ip-filter` 或改用 `redir-host` 对照即可解决。',
    principle: [
      'DNS（Domain Name System）负责把人类可读的域名（如 `example.com`）翻译成网络层可路由的 IP 地址。在未启用代理时，应用向操作系统配置的本地/路由器 DNS 发起查询；启用代理客户端后，为了按域名做分流并避免 DNS 污染，Clash / Mihomo 通常会接管 DNS 请求。',
      'Fake-IP 是 Clash / Mihomo 常见的增强模式：当应用请求解析域名时，内核立刻返回一个保留网段内的虚拟 IP（默认 `198.18.0.1/16`）并记录“虚拟 IP ↔ 真实域名”的映射表，等应用真正发起连接时再按域名匹配分流规则。这显著减少了直连/代理前的等待延迟，但某些游戏反作弊组件、企业内网工具、P2P 软件或时间同步服务会校验真实公网/内网 IP，遇到 `198.18.x.x` 就会报错。',
    ],
    steps: [
      {
        title: '查看当前操作系统网卡实际生效的 DNS 服务器',
        detail: '确认客户端关闭后未残留失效的本地回环或虚拟网卡 DNS。',
        code: `# Windows
ipconfig /all

# macOS
scutil --dns

# Linux (systemd-resolved)
resolvectl status`,
      },
      {
        title: '在终端验证域名解析结果（识别超时还是命中 Fake-IP）',
        detail: '观察返回的是真实 IP、198.18.x.x 虚拟 IP，还是直接超时。',
        code: `# Windows
nslookup example.com

# macOS / Linux
dig example.com +short`,
      },
      {
        title: '刷新操作系统与浏览器 DNS 缓存',
        detail: '修改配置或切换模式后，清理系统与 Chromium 浏览器（`chrome://net-internals/#dns`）缓存。',
        code: `# Windows
ipconfig /flushdns

# macOS
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder

# Linux (systemd-resolved)
sudo resolvectl flush-caches`,
      },
      {
        title: '为不兼容 Fake-IP 的应用配置 fake-ip-filter',
        detail: '将局域网域名、NTP 域名及特定游戏/办公域名加入 `dns.fake-ip-filter`，重载配置并重启目标软件。',
      },
    ],
    commonErrors: [
      '在 `dns.nameserver` 中只填写了当前网络直连不可达的境外明文 IP DNS，导致所有域名（包括节点自身域名）都无法解析。',
      '修改 `fake-ip-filter` 后未清理系统和浏览器旧缓存，软件仍拿着之前缓存的 `198.18.x.x` 地址连接。',
      'Android 上同时开启了系统“私人 DNS（DoT）”与代理客户端内置 DNS，导致部分 App 解析冲突。',
    ],
    causesAndFixes: [
      {
        cause: '关闭代理客户端后所有网页均报 ERR_NAME_NOT_RESOLVED',
        fix: '检查网卡 DNS 是否残留 127.0.0.1 或 198.18.0.2，恢复为“自动获取 DNS”并刷新缓存。',
      },
      {
        cause: '特定内网域名或联机软件解析出 198.18.x.x 后无法通信',
        fix: '将该域名通配符加入 `dns.fake-ip-filter`，必要时将 `enhanced-mode` 切换为 `redir-host` 对照。',
      },
    ],
    relatedTools: [
      { label: '进入 DNS 解析异常排查向导', href: '../../#/troubleshoot' },
      { label: '校验 YAML 中的 dns 配置段', href: '../../#/validator' },
    ],
    relatedSlugs: ['proxy-connection-timeout-troubleshooting', 'tun-mode-vs-system-proxy-guide', 'mihomo-config-structure-guide'],
    faqs: [
      {
        q: '为什么 `nslookup` 返回 `198.18.x.x`？这是被劫持了吗？',
        a: '不是恶意劫持。`198.18.0.0/15` 是 RFC 2544 定义的基准测试保留网段，Clash / Mihomo 在开启 `fake-ip` 模式时默认使用该网段分配虚拟映射地址。',
      },
      {
        q: 'Fake-IP 和 Redir-Host 应该选哪一个？',
        a: '日常网页浏览与移动设备使用 Fake-IP 响应更快；若你的环境大量依赖局域网内网域名、企业工具或特定联机软件，可在 Fake-IP 中补充 `fake-ip-filter`，或直接切至 Redir-Host。',
      },
    ],
  },
  {
    slug: 'tun-mode-vs-system-proxy-guide',
    cluster: '网络技术知识',
    title: '系统代理与 TUN 模式区别及 TUN 无法连接排障指南',
    metaDescription:
      '系统对比操作系统代理（System Proxy）与 TUN 虚拟网卡模式的工作层级差异、适用场景，并提供 TUN 无法开启及 Docker/WSL/VPN 路由冲突排查方法。',
    keywords: ['系统代理与 TUN 区别', 'TUN 模式无法连接', '系统代理异常'],
    searchQuestion: '系统代理和 TUN 模式底层有什么区别？什么时候该用 TUN，开启 TUN 后断网或与 Docker/WSL/公司 VPN 冲突怎么排查？',
    directAnswer:
      '系统代理（System Proxy）工作在应用层，仅对主动读取操作系统代理设置的程序（如主流浏览器）生效，权限要求低、副作用小；TUN 模式通过创建虚拟网卡工作在操作系统网络层（L3），能够接管终端 CLI、游戏、UWP 应用等不遵循系统代理的流量，但需要管理员/Root 权限，且更容易与公司 VPN、WSL2 或 Docker 虚拟网段发生路由冲突。',
    principle: [
      '在系统代理模式下，客户端只在本地回环地址（如 `127.0.0.1:7890`）开放 HTTP/SOCKS5 代理端口，并把该地址写入系统配置（Windows 为 WinINet 注册表，macOS 为网络偏好设置）。浏览器会主动把请求封装后发往该端口，但许多命令行工具（Git、npm、curl）和游戏客户端默认忽略系统代理，因此会直接走本地网卡。',
      '启用 TUN 模式后，内核会在操作系统中注册一张虚拟网络接口（Windows 常用 Wintun 驱动，macOS 为 `utun`，Linux 为 `tun0`），并配合 `auto-route: true` 修改本机路由表，将默认流量重定向进虚拟网卡，再由代理内核拆包分流。因为涉及虚拟驱动与全局路由表改写，所以必须具备管理员/服务模式权限，也必须避免多张虚拟网卡同时争抢默认路由。',
    ],
    steps: [
      {
        title: '根据使用场景合理选择模式',
        detail:
          '如果仅需浏览器上网，优先使用系统代理；如果需要让终端、开发工具、UWP 应用或全局 UDP 流量走分流，再启用 TUN 模式。',
      },
      {
        title: '确认已具备服务模式（Service Mode）或管理员权限',
        detail:
          'Windows 用户在 Clash Verge Rev 等客户端中先安装 Service Mode（服务模式）或以管理员身份运行；macOS/Linux 需完成首次授权。',
      },
      {
        title: '排查本机路由表与冲突虚拟网卡',
        detail: '若开启 TUN 后断网，立即关闭其他 VPN / 加速器，并查看本机路由表确认默认出口是否冲突。',
        code: `# Windows
route print

# macOS
netstat -rn

# Linux
ip route show`,
      },
      {
        title: '切换 TUN 协议栈（stack）并排除内网/容器网段',
        detail:
          '在 YAML 配置中将 `tun.stack` 在 `mixed`、`system`、`gvisor` 之间切换对照，并按需通过 `route-exclude-address` 排除公司内网或 Docker 容器网段。',
      },
    ],
    commonErrors: [
      '同时开启公司 VPN、游戏加速器和代理客户端 TUN 模式，导致系统默认路由互相覆盖引发断网。',
      'Windows 下未安装 Service Mode 直接点击 TUN 开关，开关自动弹回关闭。',
      '开启 TUN 后忘记关闭或清理冲突的浏览器独立代理扩展。',
    ],
    causesAndFixes: [
      {
        cause: '点击 TUN 开关立即弹回或提示 create tun failed',
        fix: '检查是否具备管理员权限/Service Mode，并确认杀毒软件未拦截 Wintun 虚拟网卡驱动。',
      },
      {
        cause: '开启 TUN 后本机上网正常但 Docker / WSL2 / 公司内网不通',
        fix: '通过 `route-exclude-address` 排除对应私网 CIDR（如 `172.17.0.0/16`、公司内网段），或开发时段切回系统代理模式。',
      },
    ],
    relatedTools: [
      { label: '进入 TUN 模式故障排查向导', href: '../../#/troubleshoot' },
      { label: '检查 YAML 中的 tun 配置块', href: '../../#/validator' },
    ],
    relatedSlugs: ['windows-macos-linux-proxy-guide', 'dns-resolution-and-fakeip-guide', 'clash-verge-rev-setup-guide'],
    faqs: [
      {
        q: 'TUN 模式中的 system、gvisor 和 mixed 栈有什么区别？',
        a: '`system` 依赖操作系统原生 TCP/IP 栈，性能较高但在部分环境兼容性略敏感；`gvisor` 在用户态实现协议栈，兼容性好但 CPU 开销略高；`mixed` 结合两者（通常 TCP 走 system、UDP 走 gvisor），是当前最常用的折中默认值。',
      },
      {
        q: 'Windows 上不用 TUN 模式能让终端走代理吗？',
        a: '可以。在 PowerShell 中为当前会话设置 `$env:HTTPS_PROXY="http://127.0.0.1:7890"`（替换为实际端口）即可，无需修改全局路由表。',
      },
    ],
  },
  {
    slug: 'proxy-port-occupied-and-conflict-guide',
    cluster: '网络故障排查',
    title: '代理端口是什么？Windows / macOS / Linux 端口占用排查指南',
    metaDescription:
      '解释代理本地监听端口（mixed-port、socks-port、external-controller）的作用，提供 Windows、macOS、Linux 三平台端口占用排查命令与冲突解决方法。',
    keywords: ['代理端口是什么', '代理端口被占用', 'mixed-port 冲突'],
    searchQuestion: '配置文件中的 mixed-port、port、socks-port 和 9090 分别是什么？提示端口被占用（address already in use）时各系统如何排查？',
    directAnswer:
      '代理端口是代理客户端在你的本机（通常是 `127.0.0.1`）打开的本地监听入口，用来接收浏览器或其他软件发来的请求。Clash / Mihomo 常见端口包括混合代理端口 `mixed-port`（如 7890 或 7897）与控制面板 API 端口 `external-controller`（如 9090）。当旧核心残留进程或其他软件已占用同一端口时，新启动的核心会报错退出，可通过分平台命令定位占用进程或更换端口号解决。',
    principle: [
      '在 TCP/IP 协议中，同一台机器的同一 IP 地址与同一协议（如 TCP）上，任意时刻只能有一个进程绑定某个特定端口号（范围 `1-65535`）。代理客户端启动时向操作系统申请绑定 `mixed-port`（同时处理 HTTP 和 SOCKS5 协议）与 `external-controller`（供图形界面或 Web 面板查询状态）。',
      '如果前一次客户端异常崩溃留下僵尸内核进程，或者电脑上同时安装了两款默认都使用 `7890` 端口的工具，操作系统就会拒绝第二次绑定并返回 `bind: address already in use`（Windows 常见为“通常每个套接字地址只允许使用一次”）。',
    ],
    steps: [
      {
        title: '确认配置文件与客户端设置中使用的实际端口号',
        detail: '查看客户端设置页或 YAML 顶层的 `mixed-port`、`port`、`socks-port` 与 `external-controller` 数值，确认端口在 `1024-65535` 的常用非特权范围内。',
      },
      {
        title: '使用对应操作系统的原生命令检查端口监听状态',
        detail: '按你当前的操作系统选择对应命令（不要把 Windows 的 `findstr` 用在 macOS/Linux 上）。',
        code: `# Windows CMD / PowerShell
netstat -ano | findstr :7890

# macOS Terminal
lsof -nP -iTCP:7890 -sTCP:LISTEN

# Linux Shell（使用 ss 原生过滤）
ss -ltnp 'sport = :7890'`,
      },
      {
        title: '核对占用进程并决定终止残留进程或更换端口',
        detail:
          '若占用进程是已关闭客户端残留的旧内核，结束该进程后重启客户端；若占用端口的是其他正常业务软件，则在代理客户端设置中更换为未占用的端口（如 7897 或 17890）。',
      },
      {
        title: '同步更新浏览器扩展或终端代理变量中的端口号',
        detail: '更换监听端口后，确保系统代理、SwitchyOmega 扩展及终端 `HTTPS_PROXY` 均同步指向新端口。',
      },
    ],
    commonErrors: [
      '在 YAML 中把端口号误写成超过 65535 的数字或带引号的字符串导致解析异常。',
      '只改了客户端监听端口，忘记同步更新浏览器代理插件里的旧端口，导致浏览器提示拒绝连接。',
      '将 `external-controller` 设为 `0.0.0.0:9090` 却没有设置 `secret`，导致同局域网设备可直接访问控制 API。',
    ],
    causesAndFixes: [
      {
        cause: '启动核心报错 bind: address already in use',
        fix: '用上述分平台命令查出占用进程 PID，结束残留内核进程或在客户端中更换 `mixed-port` / `external-controller` 端口。',
      },
      {
        cause: 'Linux 执行 `ss -ltnp \'sport = :7890\'` 没有输出',
        fix: '无输出可能表示核心未成功启动监听，也可能是客户端实际监听的是 7897 等其他端口，请先核对客户端设置中的端口号。',
      },
    ],
    relatedTools: [
      { label: '核心启动失败 → 端口占用排查', href: '../../#/troubleshoot' },
      { label: 'YAML 端口范围与安全基线检查', href: '../../#/validator' },
    ],
    relatedSlugs: ['proxy-connection-timeout-troubleshooting', 'windows-macos-linux-proxy-guide', 'clash-mihomo-yaml-validator-guide'],
    faqs: [
      {
        q: '为什么推荐使用 mixed-port 而不是分别设置 port 和 socks-port？',
        a: '`mixed-port` 可以在单个端口上自动识别 HTTP 与 SOCKS5 协议，减少端口占用数量，也降低客户端与浏览器配置端口填错的概率。',
      },
      {
        q: 'Windows 下查到 PID 后如何知道是哪个程序占用了端口？',
        a: '可打开任务管理器 → “详细信息”选项卡按 PID 排序查找，或在命令行运行 `tasklist /FI "PID eq <进程号>"` 查看程序名称。',
      },
    ],
  },
  {
    slug: 'network-latency-packet-loss-guide',
    cluster: '网络技术知识',
    title: '网络延迟高与丢包排查：TCP 与 UDP 区别及跨平台诊断命令',
    metaDescription:
      '讲解 TCP 与 UDP 传输协议的核心区别、晚高峰高延迟与丢包的常见根因、局域网网关对照测试方法以及如何在客户端中优化连接稳定性。',
    keywords: ['网络延迟与丢包排查', 'TCP 与 UDP 区别', '代理卡顿排查'],
    searchQuestion: '为什么晚高峰使用代理时延迟飙升、视频卡顿或频繁断连？TCP 和 UDP 节点在丢包环境下有什么区别？',
    directAnswer:
      '排查高延迟和丢包要先区分“本地接入层问题”与“代理链路层问题”：先测试关闭代理直连国内站点及 Ping 本地路由器网关，排除 Wi-Fi 干扰或后台上传占满上行带宽（Bufferbloat）；若仅走代理时卡顿，则重点检查是否误开全局模式、本地运营商是否对 UDP（Hysteria2 / TUIC / WireGuard）限速，以及策略组 `url-test` 测速间隔是否过短。',
    principle: [
      'TCP（Transmission Control Protocol）是面向连接的可靠传输协议，通过三次握手、序列号确认、重传与拥塞控制确保数据按序完整送达，适合网页、SSH、文件下载；但在高丢包链路上，TCP 的队头阻塞与保守拥塞控制会让吞吐明显下降。',
      'UDP（User Datagram Protocol）本身无连接、无重传，延迟开销低；现代代理协议（如基于 QUIC 的 Hysteria2、TUIC 或 WireGuard）在 UDP 之上实现了更激进的拥塞控制或快速恢复机制，在轻度丢包下往往能维持更高带宽。但许多宽带运营商、校园网或企业出口会对大流量 UDP 实施限速（QoS）甚至直接丢包，导致 UDP 节点在晚高峰比 TCP/TLS 节点更不稳定。',
    ],
    steps: [
      {
        title: '测试本机到局域网默认网关的丢包与抖动',
        detail: '先向本地路由器网关（常见 `192.168.1.1`，按实际网关替换）发送 10 次 Ping，排除无线信号或网线故障。',
        code: `# Windows
ping -n 10 192.168.1.1

# macOS / Linux
ping -c 10 192.168.1.1`,
      },
      {
        title: '检查是否存在后台大流量占满上行带宽',
        detail: '暂停本机及局域网内的网盘同步、云备份、BT/PT 上传或大文件传输，观察整体延迟抖动是否恢复平稳。',
      },
      {
        title: '核对客户端运行模式是否为 rule（规则分流）',
        detail: '确认未误开 `global`（全局模式），避免国内网站与本地资源绕路增加不必要往返延迟。',
      },
      {
        title: '对照测试同地区的 TCP/TLS 节点与 UDP 节点',
        detail: '在同一时段分别测试同一地区的 TCP 类节点（如 Trojan / VLESS TCP / SS）与 UDP 类节点（如 Hysteria2 / TUIC），根据本地运营商网络表现择优使用。',
      },
      {
        title: '合理设置 url-test 自动测速间隔',
        detail: '将 `url-test` 策略组的 `interval` 设为 `300` 秒或更长，避免高频测速导致长连接（如 SSH、会议语音、游戏）频繁切节点中断。',
      },
    ],
    commonErrors: [
      '把本地 Wi-Fi 信号弱导致的丢包误判为节点质量问题，反复更换节点无效。',
      '盲目迷信单一协议（认为 UDP 永远比 TCP 快或 TCP 永远比 UDP 稳），未在自己实际宽带环境下做对照。',
      '把延迟数值当成吞吐速度的全部指标，忽略了丢包率与抖动对实际体验的更大影响。',
    ],
    causesAndFixes: [
      {
        cause: '到路由器网关 Ping 延迟超过 30ms 或出现丢包',
        fix: '切换 5GHz Wi-Fi、改接有线网线、避开信道干扰或重启过载的路由器。',
      },
      {
        cause: '直连正常，仅 UDP 协议节点在晚高峰严重断流',
        fix: '属于典型运营商 UDP QoS 限速场景，晚高峰优先切换同地区的 TCP/TLS 节点。',
      },
    ],
    relatedTools: [
      { label: '进入延迟与丢包排查向导', href: '../../#/troubleshoot' },
      { label: '检查 YAML 策略组 interval 配置', href: '../../#/validator' },
    ],
    relatedSlugs: ['proxy-connection-timeout-troubleshooting', 'tun-mode-vs-system-proxy-guide', 'proxy-rules-and-routing-guide'],
    faqs: [
      {
        q: '为什么低延迟节点有时打开网页仍然很慢？',
        a: '网页加载同时受 DNS 解析耗时、丢包重传率、并发连接数与节点负载影响。即使单次延迟不高，只要存在持续丢包或 DNS 解析缓慢，网页仍会明显卡顿。',
      },
      {
        q: '是否应该把自动测速间隔调成 10 秒来获得最低延迟？',
        a: '不建议。过短的测速间隔不仅增加无效探测流量，还会导致策略组频繁切换出站节点，反而让正在进行的下载、SSH 或语音通话不断断线重连。',
      },
    ],
  },
];
