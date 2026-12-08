export const guidesPart4 = [
  {
    slug: 'clash-proxy-groups-guide',
    cluster: 'Clash / Mihomo 配置',
    title: 'Clash / Mihomo Proxy Groups 策略组配置详解（select / url-test / fallback）',
    metaDescription:
      '系统讲解 Clash 与 Mihomo YAML 中 proxy-groups 策略组类型（select、url-test、fallback、load-balance）的工作原理、健康检查参数与常见引用错误修复。',
    keywords: ['Proxy Groups 配置', 'Clash 策略组配置', 'url-test interval', 'fallback 故障转移'],
    searchQuestion: 'Clash / Mihomo 配置文件里的 proxy-groups 应该怎么写？select、url-test、fallback 和 load-balance 各有什么区别？',
    directAnswer:
      '`proxy-groups` 是连接分流规则（`rules`）与具体出站节点（`proxies`）的调度层。`select` 用于手动切换节点或子策略组；`url-test` 按测速延迟自动优选最低延迟节点；`fallback` 按列表顺序优先使用第一个可用节点并在故障时自动切换；`load-balance` 用于并发分摊请求。合理做法是以 `select` 作为顶层入口，嵌套 `url-test` 或 `fallback` 子组，并将测速间隔 `interval` 设为 300 秒以上以保持连接稳定。',
    principle: [
      '如果把所有 `rules` 直接写死到单个节点名，一旦该节点维护或变更名称，整份规则列表都会失效。引入 `proxy-groups` 抽象层后，规则只需要指向语义化的策略组名（如 `PROXY`、`Streaming`、`AI`），实际流量由策略组按既定策略动态分配给具体节点。',
      '对于自动调度类策略组（`url-test` 与 `fallback`），内核会按照 `interval`（单位：秒）定期向 `url`（常见为 `https://www.gstatic.com/generate_204`）发送轻量探测请求。`tolerance` 参数可设定延迟容忍阈值（例如 `100` 毫秒），只有当新节点比当前节点快出超过阈值时才触发切换，从而避免轻微延迟波动导致频繁切线。',
    ],
    steps: [
      {
        title: '明确四大策略组类型的适用场景',
        detail:
          '日常主力入口使用 `select`；自动选最快节点使用 `url-test`；优先固定主力线路、仅在断线时切备用线路使用 `fallback`；对需要保持同一出口 IP 的登录/支付站点避免使用 `load-balance`。',
      },
      {
        title: '配置健康检查参数（url / interval / tolerance）',
        detail: '为 `url-test` 和 `fallback` 显式声明 `url` 与 `interval`，避免使用过短探测周期。',
        code: `proxy-groups:
  - name: "PROXY"
    type: select
    proxies:
      - "AUTO-FAST"
      - "FAILOVER"
      - "Example-Node-01"
      - DIRECT

  - name: "AUTO-FAST"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    tolerance: 100
    proxies:
      - "Example-Node-01"
      - "Example-Node-02"

  - name: "FAILOVER"
    type: fallback
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    proxies:
      - "Example-Node-01"
      - "Example-Node-02"`,
      },
      {
        title: '校验节点引用完整性与嵌套无循环',
        detail:
          '确保 `proxy-groups` 中列出的每个成员都在 `proxies`、其他 `proxy-groups` 或内置目标（`DIRECT`、`REJECT`、`PASS`）中存在，且禁止出现 A 组引用 B 组、B 组又引用 A 组的循环引用。',
      },
      {
        title: '使用本地 YAML 配置检查器核验策略组错误',
        detail:
          '粘贴脱敏配置到本工具箱“YAML 配置检查”页，自动检测重复策略组名、悬空引用、空成员组以及缺失 `url`/`interval` 的警告。',
      },
    ],
    commonErrors: [
      '策略组 `proxies` 列表引用了已删除或拼写差一个空格的节点名称，导致核心启动报错。',
      '将 `url-test` 的 `interval` 设为 30 秒且未设 `tolerance`，导致 SSH、视频会议或游戏频繁掉线重连。',
      '对网银、账号风控敏感站点使用 `load-balance` 轮询出口，触发异地 IP 异常风控。',
    ],
    causesAndFixes: [
      {
        cause: '启动报错 proxy group references unknown proxy',
        fix: '核对节点 `name` 是否完全一致（区分大小写、全角半角与空格），若使用远端节点集合请改用 `use` 字段引用 `proxy-providers`。',
      },
      {
        cause: '长连接每隔几分钟自动中断一次',
        fix: '检查是否选中了 `url-test` 且 `interval` 过短；调大 `interval` 至 300–600 秒，或改用 `fallback` / `select` 固定节点。',
      },
    ],
    relatedTools: [
      { label: '检查 YAML 中的 proxy-groups 引用', href: '../../#/validator' },
      { label: '排查高延迟与频繁断流', href: '../../#/troubleshoot' },
    ],
    relatedSlugs: ['mihomo-config-structure-guide', 'proxy-rules-and-routing-guide', 'clash-mihomo-yaml-validator-guide'],
    faqs: [
      {
        q: '`url-test` 和 `fallback` 最大的区别是什么？',
        a: '`url-test` 会持续比较所有成员延迟并切换到最快的节点；`fallback` 只关心节点“是否可用”，只要排在第一位的节点仍能连通，即便延迟略高也不会切换，适合追求出口 IP 稳定的场景。',
      },
      {
        q: '策略组里没有写 `proxies`，只写了 `use` 合法吗？',
        a: '合法。当节点来自 `proxy-providers` 外部订阅集合时，策略组通过 `use` 引用 provider 名称，或在 Mihomo 中配合 `include-all: true` 与 `filter` 正则动态筛选节点。',
      },
    ],
  },
  {
    slug: 'proxy-protocols-comparison-guide',
    cluster: '网络技术知识',
    title: '代理协议技术原理与选型指南（Shadowsocks / Trojan / VMess / VLESS / Hysteria2 / TUIC）',
    metaDescription:
      '客观解析常见代理协议（Shadowsocks、Trojan、VMess、VLESS Reality、Hysteria2、TUIC）的底层传输特点、客户端内核支持差异与排障排查思路。',
    keywords: ['代理协议', 'VLESS Reality', 'Hysteria2 与 TCP 区别', '客户端协议兼容'],
    searchQuestion: '常见代理协议 Shadowsocks、Trojan、VMess、VLESS、Hysteria2 和 TUIC 在传输原理与客户端兼容性上有什么区别？',
    directAnswer:
      '现代代理协议按底层传输可分为两大阵营：基于 **TCP / TLS** 的协议（Shadowsocks、VMess、Trojan、VLESS / Reality）具备更好的跨网络通用性与防火墙穿透稳定性，不易受运营商 UDP QoS 限速影响；基于 **UDP / QUIC** 的协议（Hysteria2、TUIC、WireGuard）在轻度丢包环境下具有更低握手延迟与更高抗丢包吞吐，但容易在校园网、企业网或晚高峰受 UDP 限速。同时，VLESS Reality、Hysteria2、TUIC 需要较新的 Mihomo / sing-box / Xray 内核，旧版原版 Clash 无法解析。',
    principle: [
      '不同协议解决的核心工程问题各有侧重：Shadowsocks 以轻量对称加密著称，资源开销极低；VMess 在加密之外加入了基于时间戳的动态认证机制（因此对本机 NTP 时间同步要求严格）；Trojan 与 VLESS（配合 TLS/Reality）将代理流量承载在标准 TLS 握手上，重点提升在严格端口/协议审查环境下的可用性。',
      '而 Hysteria2 与 TUIC 构建在 QUIC（UDP 之上）协议栈，避免了 TCP 在丢包时因队头阻塞导致的速率骤降，适合移动弱网或跨洋高丢包链路。但在实际网络环境中，并没有“在所有宽带下永远最快”的单一协议，必须结合所在网络对 TCP 443 与 UDP 端口的策略灵活选择。',
    ],
    steps: [
      {
        title: '先核对本地客户端内核是否支持目标协议',
        detail:
          '查看客户端内置内核：Mihomo（Clash Verge Rev / FlClash）、sing-box 与新版 Xray-core（v2rayN / v2rayNG）支持绝大多数现代协议；若仍在使用停止维护的旧版原版 Clash，导入 VLESS / Hysteria2 / TUIC 节点会直接报错或跳过。',
      },
      {
        title: '区分 TCP/TLS 与 UDP/QUIC 在当前宽带的表现',
        detail:
          '若在公司网、校园网或晚高峰发现 Hysteria2 / TUIC 全部超时或频繁断流，优先对照测试同地区的 Trojan / VLESS TCP / Shadowsocks 节点。',
      },
      {
        title: '关注协议对本机时钟与 TLS 参数的依赖',
        detail:
          '使用 VMess、Trojan、VLESS TLS / Reality 时，保持操作系统 NTP 时间同步准确，避免因时间偏差触发认证拒绝或证书有效期校验失败。',
      },
      {
        title: '结合客户端日志确认具体握手失败原因',
        detail:
          '当某一类协议集中失效时，查看日志中的 `unsupported proxy type`、`tls handshake` 或 `quic timeout` 关键字，即可快速区分是内核过旧、时钟偏差还是运营商 UDP 限制。',
      },
    ],
    commonErrors: [
      '在旧版客户端中导入包含 VLESS Reality 或 Hysteria2 的订阅，误以为节点全部故障，实则是内核不支持该协议。',
      '在明显限速 UDP 的企业或校园网络中只测试 Hysteria2 节点，未切换到 TCP 443 节点对照。',
      '混淆传输协议兼容性与配置文件格式（例如把 sing-box JSON 节点结构直接复制到 Mihomo YAML）。',
    ],
    causesAndFixes: [
      {
        cause: '日志提示 unsupported proxy type 或节点导入后缺失',
        fix: '升级客户端至活跃维护的 Mihomo / sing-box / Xray 内核版本，并确认订阅格式与客户端匹配。',
      },
      {
        cause: '仅 Hysteria2 / TUIC 在晚高峰不可用，但 TCP 节点正常',
        fix: '当前出口网络存在 UDP 限速或阻断，优先切换 TCP/TLS 协议节点使用。',
      },
    ],
    relatedTools: [
      { label: '查看各客户端支持的内核与资料', href: '../../#/clients' },
      { label: '部分协议节点无法连接排查向导', href: '../../#/troubleshoot' },
    ],
    relatedSlugs: ['network-latency-packet-loss-guide', 'proxy-connection-timeout-troubleshooting', 'mihomo-config-structure-guide'],
    faqs: [
      {
        q: '是不是 Hysteria2 一定比 Trojan 或 VLESS 快？',
        a: '不一定。在存在轻度丢包且不限制 UDP 的网络中，Hysteria2 往往能跑出更高吞吐；但在对 UDP 实施限速或丢包的宽带、校园网、企业网中，基于 TCP/TLS 的 Trojan 或 VLESS 往往更稳定。',
      },
      {
        q: '为什么客户端资料库里要区分 Mihomo 和 sing-box？',
        a: '两者虽然都支持主流现代协议，但配置格式完全不同：Mihomo 使用 YAML 规范，sing-box 使用严格 JSON 规范，排查配置语法时必须使用各自对应的校验工具。',
      },
    ],
  },
];
