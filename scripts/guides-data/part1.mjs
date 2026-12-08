export const guidesPart1 = [
  {
    slug: 'clash-mihomo-yaml-validator-guide',
    cluster: 'Clash / Mihomo 配置',
    title: 'Clash / Mihomo YAML 配置检查与常见语法错误排障指南',
    metaDescription:
      '系统讲解 Clash 与 Mihomo YAML 配置文件的语法校验方法、常见缩进与引用错误定位、内核兼容性边界及浏览器本地离线检查流程。',
    keywords: ['Clash 配置检查', 'Clash YAML 配置验证', 'Mihomo 配置检查', 'Mihomo YAML 语法错误', 'Clash 配置文件检测'],
    searchQuestion: '导入 Clash 或 Mihomo YAML 配置文件时频繁报语法错误、解析失败或核心无法启动，如何在不上传配置的前提下快速定位问题？',
    directAnswer:
      'Clash 与 Mihomo 配置文件严格遵循 YAML 缩进与键值映射规范。最常见的报错原因包括：使用了 Tab 制表符缩进、冒号后缺少半角空格、节点名称重复、策略组引用了未定义的节点名、或将 sing-box JSON / Base64 订阅误导入 YAML 客户端。建议先在浏览器本地使用 YAML 配置检查器完成语法与结构校验，再结合客户端运行日志核对内核字段兼容性。',
    principle: [
      'YAML（YAML Ain’t Markup Language）依靠严格的半角空格缩进来表达层级结构，而不是像 JSON 那样依赖花括号。在 Clash / Mihomo 内核加载 `config.yaml` 时，解析器会先将文本反序列化为内存对象，再依次初始化端口（`mixed-port`）、DNS 模块（`dns`）、TUN 模块（`tun`）、出站节点（`proxies`）、策略组（`proxy-groups`）与分流规则（`rules`）。',
      '因此，配置故障通常分为两个阶段：第一阶段是“YAML 词法/语法错误”，例如混用 Tab、引号未闭合、冒号后缺空格，这会直接导致整个文件无法解析；第二阶段是“逻辑与内核 Schema 错误”，例如 YAML 语法完全合法，但 `proxy-groups` 中引用了一个拼写错误的节点名，或者在旧版 Clash 内核中使用了 Mihomo 专属的 `vless` / `hysteria2` / `reality-opts` 字段。',
      '特别需要注意的是：语法检查通过只代表文本符合 YAML 规范与常见结构约定，并不等同于一定兼容你当前安装的客户端内核版本。不同内核分支（原版 Clash、Mihomo、Stash）对新协议与实验性字段的支持范围并不完全一致。',
    ],
    steps: [
      {
        title: '脱敏准备配置文件',
        detail:
          '在排查或求助前，先复制一份配置文件副本，将真实节点域名、密码、UUID 或订阅 Token 替换为占位符（如 `example.invalid`）。使用本工具箱的本地检查器时，所有解析均在浏览器内存中完成，不发生任何网络上传。',
      },
      {
        title: '打开本地 YAML 配置检查器执行语法校验',
        detail:
          '进入本工具箱的 YAML 配置检查页，粘贴配置内容。检查器会首先扫描 Tab 制表符并调用 `js-yaml` 解析器输出精确的错误行号与列号。',
      },
      {
        title: '核对核心顶层字段与端口范围',
        detail:
          '确认 `mixed-port`、`port`、`socks-port` 均为 `1-65535` 的整数，检查 `mode` 是否为 `rule` / `global` / `direct`，并排查 `external-controller` 是否误绑定 `0.0.0.0` 且未设 `secret`。',
        code: `mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
external-controller: 127.0.0.1:9090`,
      },
      {
        title: '检查节点唯一性与策略组引用闭环',
        detail:
          '确认 `proxies` 中所有节点的 `name` 全局唯一，且 `proxy-groups` 的 `proxies` 列表只引用了已定义的节点名、其他策略组名或内置策略（`DIRECT`、`REJECT`、`PASS`）。',
      },
      {
        title: '验证 rules 列表格式与 MATCH 位置',
        detail:
          '逐条检查规则是否使用英文半角逗号分隔（`TYPE,PAYLOAD,TARGET`），确保兜底规则 `MATCH,PROXY` 位于 `rules` 列表最后一行，避免其后的规则全部失效。',
      },
    ],
    commonErrors: [
      '在缩进中混入 Tab 键（肉眼看似对齐，但 YAML 规范明令禁止 Tab 缩进）。',
      '键值对冒号后未留半角空格，例如写成 `mode:rule` 而非 `mode: rule`，或误用了中文全角冒号 `：`。',
      '节点名称包含特殊字符（如 `: `、`#`、`[`）但未用双引号包裹，导致解析器将其截断为注释或映射。',
      '把 sing-box 的 JSON 配置或通用 Base64 节点列表直接保存为 `.yaml` 导入 Mihomo。',
    ],
    causesAndFixes: [
      {
        cause: '提示 bad indentation of a mapping entry 或 Tab 缩进错误',
        fix: '在编辑器开启显示不可见字符，将全部 Tab 替换为 2 个半角空格，确保同一层级键的左侧缩进列数完全一致。',
      },
      {
        cause: '提示 Proxy group references unknown proxy',
        fix: '检查策略组中引用的节点名称是否存在前后空格、大小写或表情符号差异，或对应节点已被删除但策略组未同步更新。',
      },
      {
        cause: '本地语法检查通过，但客户端仍提示不支持某字段或启动失败',
        fix: '核对客户端内核是否为最新 Mihomo 版本；若使用的是旧版 Clash 内核，不支持 VLESS、Hysteria2、TUIC 等新协议字段，应升级客户端内核。',
      },
    ],
    relatedTools: [
      { label: '打开 Clash / Mihomo YAML 配置检查器', href: '../../#/validator' },
      { label: '核心启动失败动态排查向导', href: '../../#/troubleshoot' },
    ],
    relatedSlugs: ['mihomo-config-structure-guide', 'clash-verge-rev-setup-guide', 'proxy-rules-and-routing-guide'],
    faqs: [
      {
        q: '在线 YAML 配置检查会上传我的配置文件或节点密码吗？',
        a: '不会。Network Connection Toolkit 的 YAML 检查器全部运行在浏览器本地内存中，不连接后端接口，不保存订阅链接与密码，刷新页面即自动清空。',
      },
      {
        q: '检查器提示通过后，为什么某些旧客户端还是无法导入？',
        a: '语法检查通过不等于配置一定兼容所有客户端内核。例如旧版原版 Clash 不支持 Mihomo 引入的新协议与部分 DNS/TUN 扩展字段，导入前请确认客户端内核版本。',
      },
      {
        q: 'sing-box 的配置文件可以用 Clash YAML 检查器验证吗？',
        a: '不可以。sing-box 使用严格的 JSON 规范，请使用官方命令行 `sing-box check -c config.json` 执行本地校验。',
      },
    ],
  },
  {
    slug: 'clash-verge-rev-setup-guide',
    cluster: '客户端知识',
    title: 'Clash Verge Rev 配置导入、覆写规则与常见故障排查教程',
    metaDescription:
      '面向 Windows、macOS 与 Linux 用户的 Clash Verge Rev 使用教程：涵盖 YAML 订阅导入、全局覆写脚本、系统代理与 TUN 服务模式配置及常见故障处理。',
    keywords: ['Clash Verge Rev 配置', 'Clash Verge Rev 使用教程', 'Clash 配置导入教程'],
    searchQuestion: '如何在 Windows / macOS / Linux 上正确配置 Clash Verge Rev，避免订阅更新覆盖本地修改，并解决系统代理与 TUN 模式异常？',
    directAnswer:
      'Clash Verge Rev 是基于 Tauri 与 Mihomo 内核的跨平台桌面端 GUI 客户端。推荐做法是：通过官方渠道安装客户端，在“订阅（Profiles）”页导入 Clash/Mihomo YAML 订阅，需要自定义 DNS、端口或分流规则时使用客户端自带的“覆写（Merge / Script）”功能而非直接编辑远端订阅文件；需要接管终端或游戏流量时，在 Windows 安装 Service Mode（服务模式）后再启用 TUN。',
    principle: [
      'Clash Verge Rev 将图形界面层（Tauri）与底层代理内核（Mihomo）分离运行。你在界面中切换的“系统代理”本质上是修改操作系统的代理设置，将 HTTP/HTTPS 流量导向本地 `mixed-port`（常见默认值为 7897 或 7890）；而开启“TUN 模式”则会通过虚拟网卡（Windows 下依赖 Wintun 与系统服务）在更底层接管本机大部分应用流量。',
      '很多新手习惯直接手动修改下载下来的订阅 YAML 文件，但只要下次点击“更新订阅”，远端文件就会覆盖掉全部本地改动。Clash Verge Rev 提供的全局/单配置覆写（Merge YAML 或 JavaScript 覆写脚本）会在加载配置时动态合并你的自定义项，既保留远端节点更新，又不丢失本地规则与 DNS 优化。',
    ],
    steps: [
      {
        title: '确认内核版本与基础端口设置',
        detail:
          '打开 Clash Verge Rev 的“设置（Settings）”，查看当前内置的 Mihomo 内核版本，记录“混合端口（Mixed Port）”数值（默认多为 7897），避免与本机其他代理软件冲突。',
      },
      {
        title: '导入 Clash / Mihomo YAML 订阅配置',
        detail:
          '进入“订阅（Profiles）”页面，粘贴服务提供方提供的 Clash / Mihomo 专用订阅地址并点击导入。若导入失败，先暂时关闭旧的系统代理避免“代理套代理”环路。',
      },
      {
        title: '使用 Merge 覆写保留本地自定义配置',
        detail:
          '右键目标订阅或打开“全局扩展覆写配置（Merge）”，仅写入需要覆盖的片段（例如自定义 `dns.fake-ip-filter` 或追加直连规则），保存后重新加载配置。',
        code: `# 示例：Clash Verge Rev Merge 覆写片段（仅追加必要字段）
dns:
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.windows.com"
    - "time.apple.com"`,
      },
      {
        title: '按需开启系统代理或 TUN 服务模式',
        detail:
          '日常浏览器访问仅需开启“系统代理”；若需要让 Git、PowerShell、WSL 或不遵循系统代理的软件走分流，先在设置中安装并激活 Service Mode（服务模式），再开启 TUN 开关。',
      },
      {
        title: '核对策略组模式与实时连接日志',
        detail:
          '在“代理（Proxies）”页确认顶部运行模式为“规则（Rule）”，检查主力策略组未误选 `REJECT`，并通过“连接（Connections）”和“日志（Logs）”页观察实际命中规则。',
      },
    ],
    commonErrors: [
      '将通用 Base64 订阅或 sing-box JSON 链接直接导入 Clash Verge Rev，导致解析报错。',
      '直接修改远端 Profile 文件内容，订阅刷新后本地规则全部丢失。',
      '在 Windows 未安装 Service Mode 且未以管理员身份运行时直接点 TUN 开关，导致开关瞬间回弹关闭。',
      '同时开启 Clash Verge Rev 的系统代理与浏览器 SwitchyOmega 固定旧端口规则，造成所有网页无法打开。',
    ],
    causesAndFixes: [
      {
        cause: '导入订阅提示 Invalid YAML 或节点数为 0',
        fix: '核对订阅格式是否为 Clash/Mihomo YAML；若手动导入本地文件，先用本工具箱 YAML 检查器定位语法错误。',
      },
      {
        cause: '退出客户端后 Windows 浏览器无法打开任何网页',
        fix: '打开 Windows 设置 → 网络和 Internet → 代理，关闭残留的“使用代理服务器”开关。',
      },
      {
        cause: '内核启动失败且日志提示 address already in use',
        fix: '检查 7897 / 7890 / 9090 端口是否被残留进程占用，在设置中更换端口或结束冲突进程后重启。',
      },
    ],
    relatedTools: [
      { label: '查看客户端配置资料库', href: '../../#/clients' },
      { label: '打开 YAML 配置检查器', href: '../../#/validator' },
      { label: '进入交互式故障排查向导', href: '../../#/troubleshoot' },
    ],
    relatedSlugs: ['clash-mihomo-yaml-validator-guide', 'tun-mode-vs-system-proxy-guide', 'windows-macos-linux-proxy-guide'],
    faqs: [
      {
        q: 'Clash Verge Rev 的默认端口是 7890 还是 7897？',
        a: '较新的 Clash Verge Rev 默认混合端口通常为 7897，部分旧配置或手动模板使用 7890。实际请以客户端“设置 → 端口设置”中显示的数值为准。',
      },
      {
        q: '开启 TUN 模式后还需要同时开启系统代理吗？',
        a: '大多数桌面场景下开启 TUN 后即可接管系统流量，不必同时开启系统代理；但在少数局域网或特定应用环境下，可根据实际连通情况择一启用，避免路由与代理叠加干扰。',
      },
    ],
  },
  {
    slug: 'mihomo-config-structure-guide',
    cluster: 'Clash / Mihomo 配置',
    title: 'Mihomo（原 Clash Meta）YAML 配置文件结构与规则分流详解',
    metaDescription:
      '全面解析 Mihomo（原 Clash Meta）YAML 配置文件的核心区块结构：端口、DNS、TUN、proxies、proxy-groups、rules 与 rule-providers 工作机制。',
    keywords: ['Mihomo 使用教程', 'YAML 配置文件结构', 'Clash 规则配置教程', 'Mihomo 配置检查'],
    searchQuestion: 'Mihomo（原 Clash Meta）配置文件由哪些核心区块组成？各字段之间是如何关联并协同工作的？',
    directAnswer:
      '一份标准的 Mihomo YAML 配置文件主要由六大逻辑区块构成：基础监听参数（端口、运行模式、日志）、DNS 解析模块（`dns`）、虚拟网卡模块（`tun`）、出站节点定义（`proxies` / `proxy-providers`）、策略组调度（`proxy-groups`）以及分流匹配规则（`rules` / `rule-providers`）。流量进入内核后按“入站 → 域名嗅探/DNS → 规则自上而下匹配 → 策略组选路 → 出站节点”流转。',
    principle: [
      'Mihomo 是原 Clash.Meta 演进而来的开源代理内核，在保持 Clash YAML 顶层结构的基础上，大幅扩展了现代传输协议（VLESS、Reality、Hysteria2、TUIC、WireGuard）与规则集能力。',
      '理解 Mihomo 配置的关键在于抓住“引用链”：底部的 `rules` 决定一条连接去往哪个策略目标（例如 `PROXY`、`DIRECT`、`REJECT`）；`proxy-groups` 定义了每个策略组包含哪些节点或子策略组，以及测速/故障转移方式（`select`、`url-test`、`fallback`、`load-balance`）；而 `proxies`（或远端 `proxy-providers`）定义了实际出站节点的协议、地址与认证参数。只要这条引用链中任意一环名称拼写不一致，配置就会加载报错。',
    ],
    steps: [
      {
        title: '配置基础监听与安全基线',
        detail:
          '优先使用 `mixed-port` 同时提供 HTTP 与 SOCKS5 混合监听；`allow-lan` 在公共 Wi-Fi 下保持 `false`；`external-controller` 尽量绑定 `127.0.0.1`，如需局域网访问必须设置 `secret`。',
      },
      {
        title: '配置 DNS 模块避免解析污染与环路',
        detail:
          '在 `dns` 区块启用 `enable: true`，配置可靠的 `nameserver`（如国内运营商或公共 DoH），并根据软件兼容性选择 `fake-ip` 或 `redir-host`，同时补充 `fake-ip-filter`。',
      },
      {
        title: '定义出站节点与策略组层级',
        detail:
          '保持 `proxies` 中每个节点的 `name` 唯一；在 `proxy-groups` 中建立“手动选择（`select`）→ 自动测速（`url-test`）→ 具体节点”的两层结构，且 `url-test` 建议将 `interval` 设为 300 秒以上以减少无效探测。',
        code: `proxy-groups:
  - name: "PROXY"
    type: select
    proxies:
      - "AUTO"
      - DIRECT

  - name: "AUTO"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    proxies:
      - "Example-Node-01"`,
      },
      {
        title: '按精确度从高到低编写 rules',
        detail:
          '将精确域名（`DOMAIN`）、局域网段（`IP-CIDR,127.0.0.0/8,DIRECT,no-resolve`）放在上方，将 `GEOIP,CN,DIRECT` 放在中后段，把 `MATCH,PROXY` 放在最后一行作为兜底。',
      },
    ],
    commonErrors: [
      '将 `MATCH` 规则写在 `rules` 中间，导致其后的所有分流规则完全被跳过。',
      '给 `IP-CIDR` 规则忘记加 `no-resolve`，导致本来可以直接按域名分流的请求被迫先触发一次本地 DNS 解析。',
      '把 `url-test` 的 `interval` 设得过短（例如 30 秒），造成频繁切换节点导致 SSH 或长连接断流。',
    ],
    causesAndFixes: [
      {
        cause: 'Mihomo 启动报 rule target not found',
        fix: '核对 `rules` 第三段（或 `MATCH` 第二段）的目标名是否与 `proxy-groups` 中的 `name` 完全一致（含空格与大小写）。',
      },
      {
        cause: '开启 allow-lan 后局域网其他设备仍无法连接',
        fix: '检查操作系统防火墙是否放行了对应 `mixed-port` 的入站 TCP 流量，并确认设备处于同一子网。',
      },
    ],
    relatedTools: [
      { label: '使用本地 YAML 检查器校验结构', href: '../../#/validator' },
      { label: '查看 Mihomo 官方仓库与资料', href: '../../#/clients' },
    ],
    relatedSlugs: ['clash-mihomo-yaml-validator-guide', 'proxy-rules-and-routing-guide', 'dns-resolution-and-fakeip-guide'],
    faqs: [
      {
        q: 'Clash Meta 和 Mihomo 是两个不同的内核吗？',
        a: '不是。Mihomo 是原 Clash.Meta 社区正式更名后的延续维护版本，原有标注 Clash Meta 的 YAML 配置绝大多数可直接用于 Mihomo。',
      },
      {
        q: '为什么规则里的 IP-CIDR 经常带一个 no-resolve 参数？',
        a: '加上 `no-resolve` 后，若请求目标是域名而非裸 IP，内核会跳过对该 IP 规则的 DNS 解析触发，直接继续匹配后续规则，避免不必要的本地解析延迟或泄露。',
      },
    ],
  },
  {
    slug: 'proxy-connection-timeout-troubleshooting',
    cluster: '网络故障排查',
    title: '代理连接失败与 Clash 节点无法连接超时原因深度排查',
    metaDescription:
      '系统排查代理连接失败、Clash 节点全部超时与部分节点无法连接的真实原因：涵盖本地网络、NTP 时间同步、端口监听、协议限制与跨平台命令对照。',
    keywords: ['代理连接失败', 'Clash 节点无法连接', '代理连接超时', '网络连接超时原因'],
    searchQuestion: '代理客户端显示已启动，但所有节点或部分节点全部超时无法连接，应该按什么顺序定位真正原因？',
    directAnswer:
      '排查代理连接超时最关键的第一步是区分“故障范围”：如果所有地区、所有协议的节点全部超时，重点检查本机直连网络、系统时钟（NTP）、订阅有效期、本地代理端口与上游 DNS；如果仅部分节点失效而其他节点正常，则无需反复重置系统代理，应聚焦地区线路波动、UDP 协议限速、出口端口限制或客户端内核协议兼容性。',
    principle: [
      '一次完整的代理连接需要经过四个串联环节：① 应用程序把流量交给本地代理端口或 TUN 虚拟网卡；② 代理内核解析节点域名并向远端入口发起 TCP/UDP 握手；③ 客户端与服务端完成 TLS/协议加密认证（依赖准确的本机时间戳与匹配的协议字段）；④ 远端节点转发请求并返回响应。',
      '上述任意一环中断，在用户侧往往都表现为“超时（i/o timeout）”或网页打不开。把全局超时、局部失效与核心崩溃三类现象拆开排查，可以避免盲目重装客户端或误改正常配置。',
    ],
    steps: [
      {
        title: '第一步：先测本机直连网络（区分宽带故障与代理故障）',
        detail: '暂时关闭代理客户端的系统代理与 TUN，在终端向公网基础 IP 发送 4 次探测包。',
        code: `# Windows CMD / PowerShell
ping -n 4 223.5.5.5

# macOS / Linux Terminal
ping -c 4 223.5.5.5`,
      },
      {
        title: '第二步：核对本机 NTP 时间同步状态（并与 TLS 证书验证区分）',
        detail:
          '系统时间误差超过 60 秒会导致 VMess、Trojan 及 TLS 有效期判断失败。只读检查时间状态，不自动修改系统时间。',
        code: `# Windows（查询 W32Time 服务状态，非实时精确偏差）
w32tm /query /status

# macOS（只读查询 NTP 偏差）
sntp time.apple.com

# Linux（systemd 发行版；非 systemd 可选 chronyc tracking 或 ntpq -p）
timedatectl status`,
      },
      {
        title: '第三步：检查本地监听端口是否处于 LISTEN 状态',
        detail: '确认客户端确实在预期的 `mixed-port` 上监听，未被其他程序占用。',
        code: `# Windows
netstat -ano | findstr :7890

# macOS
lsof -nP -iTCP:7890 -sTCP:LISTEN

# Linux
ss -ltnp 'sport = :7890'`,
      },
      {
        title: '第四步：按“地区 / 协议 / 端口”对局部失效节点做对照',
        detail:
          '若仅部分节点超时，分别测试同地区的 TCP/TLS 节点与 UDP 类节点（Hysteria2 / TUIC），再切换手机 4G/5G 热点对照验证是否为当前宽带限制。',
      },
      {
        title: '第五步：读取客户端 Logs 面板关键字定位根因',
        detail:
          '将日志级别调至 `info` 或 `debug`，重点识别 `i/o timeout`（链路/防火墙丢弃）、`connection refused`（端口未开或被拒）、`x509 / tls`（证书或时间问题）、`unsupported proxy type`（内核过旧）。',
      },
    ],
    commonErrors: [
      '发现部分节点超时后，反复重装客户端或重置 Windows 网络栈，忽略了可用节点已证明本机代理链路正常。',
      '只看节点列表里缓存的历史延迟数字，未更新订阅或未查看实时 Logs 面板。',
      '将 Windows 专属的 `ping -n` 或 `netstat -ano | findstr` 直接照搬到 macOS/Linux 终端执行。',
    ],
    causesAndFixes: [
      {
        cause: '所有节点均提示 tls handshake error 或认证失败',
        fix: '核对本机时区与自动时间同步；若时间无误，结合日志单独核对节点 SNI 与证书配置。',
      },
      {
        cause: '仅 Hysteria2 / TUIC / WireGuard 节点超时，TCP/TLS 节点正常',
        fix: '当前宽带、校园网或企业防火墙对 UDP 存在限速或阻断，优先切换 TCP/TLS 传输协议节点。',
      },
      {
        cause: '切换手机热点后所有节点立刻恢复，切回宽带再次超时',
        fix: '说明故障位于本地路由器、宽带 DNS 或运营商线路策略，重点排查路由器设置与上游 DNS。',
      },
    ],
    relatedTools: [
      { label: '打开 A/B/C 动态分支故障排查向导', href: '../../#/troubleshoot' },
      { label: '检查 Clash / Mihomo YAML 配置', href: '../../#/validator' },
    ],
    relatedSlugs: ['dns-resolution-and-fakeip-guide', 'proxy-port-occupied-and-conflict-guide', 'network-latency-packet-loss-guide'],
    faqs: [
      {
        q: '为什么本工具箱不提供“网页一键测速”判断节点是否超时？',
        a: '浏览器出于安全沙箱限制无法直接探测本机底层代理端口、路由表或真实 ICMP 丢包。我们拒绝生成伪造的测速动画，而是提供真实可验证的跨平台本机诊断命令。',
      },
      {
        q: '为什么关闭代理后国内网站正常，一开代理就全部超时？',
        a: '常见原因包括：系统代理端口与客户端实际监听端口不一致、订阅已过期、策略组误选了失效节点或 REJECT，以及客户端 DNS 配置了当前网络不可达的上游服务器。',
      },
    ],
  },
];
