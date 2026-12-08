export type CommandPlatform = 'Windows' | 'macOS' | 'Linux' | 'macOS / Linux';

export interface DiagnosticCommand {
  /** 适用操作系统 */
  os: CommandPlatform;
  /** 具体命令 */
  command: string;
  /** 命令用途 */
  purpose: string;
  /** 预期结果 */
  expected: string;
  /** 异常结果说明 */
  abnormal: string;
  /** 下一步处理建议 */
  nextStep: string;
}

export interface TroubleshootStep {
  id: string;
  title: string;
  detail: string;
  commands?: DiagnosticCommand[];
  expectedResult: string;
  nextAction: string;
}

export interface DiagnosticBranch {
  id: string;
  label: string;
  symptomSummary: string;
  guidance: string;
  warningNote?: string;
  steps: TroubleshootStep[];
}

export interface TroubleshootScenario {
  id: string;
  title: string;
  category: string;
  platforms: string;
  summary: string;
  question: string;
  branches: DiagnosticBranch[];
}

export const troubleshootScenarios: TroubleshootScenario[] = [
  {
    id: 'cannot-connect',
    title: '客户端无法连接',
    category: '基础连接',
    platforms: '全平台',
    summary: '客户端启动后节点大面积超时、部分协议异常或核心直接退出，按具体现象选择分支排查。',
    question: '当前更符合以下哪种故障现象？',
    branches: [
      {
        id: 'all-timeout',
        label: 'A. 所有节点全部超时',
        symptomSummary:
          '客户端进程正常运行，但使用任意地区、任意协议的节点均无响应或全部超时。',
        guidance:
          '全局性超时通常源于本机基础网络中断、系统时间偏差导致 TLS/协议握手失败、订阅过期或被重置、系统代理端口异常、上游 DNS 失效，应按“底层网络 → 系统时间 → 订阅状态 → 本地端口与代理 → DNS → 客户端日志”顺序逐项排除。',
        warningNote:
          '注意：本机系统时钟误差超过 60 秒会直接导致 VMess / Trojan / TLS 握手全部失败，但普通国内 HTTP 网页可能看似正常。',
        steps: [
          {
            id: 'cc-all-1',
            title: '检查本地直连网络是否正常',
            detail:
              '先暂时关闭代理客户端的系统代理与 TUN 模式，直接测试本机到公网基础 IP 的连通性，排除本地 Wi-Fi、路由器或宽带断网。',
            commands: [
              {
                os: 'Windows',
                command: 'ping -n 4 223.5.5.5',
                purpose: '发送 4 个 ICMP 探测包，验证 Windows 本机直连外网基础链路是否通畅。',
                expected: '收到 4 次回复（已接收 = 4，丢失 = 0%），延迟平稳。',
                abnormal: '提示“请求超时”“传输失败”或 100% 丢包。',
                nextStep: '先排查网线、Wi-Fi、路由器或宽带拨号状态；直连恢复后再重新启动代理客户端。',
              },
              {
                os: 'macOS / Linux',
                command: 'ping -c 4 223.5.5.5',
                purpose: '发送 4 个 ICMP 探测包，验证 macOS / Linux 本机直连外网基础链路是否通畅。',
                expected: '4 packets transmitted, 4 received, 0.0% packet loss。',
                abnormal: '显示 Request timeout、Network is unreachable 或 100% packet loss。',
                nextStep: '先排查本机网卡、默认网关与宽带连接；直连正常后再继续排查代理客户端。',
              },
            ],
            expectedResult: '关闭代理后，本机基础网络连通且常规直连网页可正常打开。',
            nextAction:
              '若直连也无法通信，说明问题在本地网络而非代理客户端；若直连正常，继续核对系统时间。',
          },
          {
            id: 'cc-all-2',
            title: '核对系统时间同步（NTP）与 TLS 时间校验区分',
            detail:
              '先确认本机时区正确且 NTP 时间同步正常。请注意区分两类检查：本步骤仅用于检查本机系统时钟的 NTP 同步状态（不自动修改系统时间，也不自动执行管理员命令）；而 TLS 证书验证还涉及证书链、域名/SNI 匹配及证书有效期区间（NotBefore/NotAfter），需要结合客户端日志单独判断。',
            commands: [
              {
                os: 'Windows',
                command: 'w32tm /query /status',
                purpose:
                  '仅用于查询 Windows 时间服务（W32Time）的运行状态、当前时间源与上次同步时间（只读查询，并非实时精确时间偏差检测，也不会修改系统时间）。',
                expected:
                  '显示有效时间源（如 time.windows.com）且上次成功同步时间较新，服务状态正常；如需手动观测实时偏差，可另行只读运行 w32tm /stripchart /computer:time.windows.com /samples:3 /dataonly。',
                abnormal:
                  '提示时间服务未运行、时间源显示 Local CMOS Clock，或上次同步时间明显过旧。',
                nextStep:
                  '手动在 Windows“设置 → 时间和语言”核对时区并开启自动设置时间；若本机时间正常但日志仍报 TLS 证书错误，请转去排查证书链或 SNI 配置，勿与 NTP 混淆。',
              },
              {
                os: 'macOS',
                command: 'sntp time.apple.com',
                purpose:
                  '向 Apple NTP 服务器执行只读查询，查看本机时钟与网络标准时间的偏差（仅检查 NTP 时间偏差，不修改系统时间，不替代 TLS 证书验证）。',
                expected: '返回的时间偏差值（offset）在 ±1 秒以内，且系统时区与所在地一致。',
                abnormal: '显示偏差超过 60 秒，或因网络/UDP 123 端口受限返回连接超时。',
                nextStep:
                  '手动前往“系统设置 → 通用 → 日期与时间”确认已开启自动设置时间；若时间准确但节点仍报 TLS 握手异常，请在日志中排查证书有效性或 SNI 字段。',
              },
              {
                os: 'Linux',
                command: 'timedatectl status',
                purpose:
                  '检查基于 systemd 的 Linux 发行版（如 Ubuntu、Debian、Fedora、Arch）的系统时钟、时区与 NTP 同步状态（只读查询；非 systemd 系统或独立时间服务可改用 chrony 的 chronyc tracking 或 ntpd 的 ntpq -p）。',
                expected:
                  'systemd 环境下显示 System clock synchronized: yes 且 NTP service: active（使用 chronyc tracking 时 Leap status 为 Normal；使用 ntpq -p 时存在带 * 标记的同步源）。',
                abnormal:
                  '显示 System clock synchronized: no、命令提示系统未使用 systemd，或 chrony/ntpd 无有效上游同步源。',
                nextStep:
                  '请根据发行版手动核对 systemd-timesyncd、chrony 或 ntpd 的同步配置并确认时区正确；若系统时间无异常，再通过客户端日志单独排查 TLS 证书校验问题。',
              },
            ],
            expectedResult:
              '本机时区正确且 NTP 时间同步状态正常，已排除因本机时钟大幅偏移引发的协议时间戳拒收或证书有效期误判。',
            nextAction:
              '若此前存在较大时钟偏差，手动校准后重启客户端复测；若本机时间本就准确，说明问题不在系统时钟，请继续检查订阅状态或在步骤 6 结合日志单独排查 TLS 证书验证错误。',
          },
          {
            id: 'cc-all-3',
            title: '核实订阅是否过期或流量耗尽',
            detail:
              '登录服务提供方官方后台核对套餐有效期、剩余流量与订阅链接是否被重置，并在客户端手动刷新一次订阅配置。',
            expectedResult: '套餐处于有效期内、流量未耗尽，且客户端成功更新至最新节点列表。',
            nextAction:
              '若订阅已过期或被重置，续费或导入最新订阅链接即可；若订阅有效但所有节点仍超时，继续检查本地代理端口。',
          },
          {
            id: 'cc-all-4',
            title: '检查客户端本地监听端口与系统代理状态',
            detail:
              '确认客户端“系统代理”开关已开启，且系统代理指向的本地端口（如 7890 / 7897）确由当前代理内核监听。',
            commands: [
              {
                os: 'Windows',
                command: 'netstat -ano | findstr :7890',
                purpose: '检查 Windows 本机 7890 端口（按实际 mixed-port 替换）是否处于监听状态及对应 PID。',
                expected: '输出包含 127.0.0.1:7890 且状态为 LISTENING。',
                abnormal: '无任何输出（核心未监听该端口），或监听 PID 属于其他无关程序。',
                nextStep: '核对客户端配置的 mixed-port 与系统代理端口是否一致；若端口冲突则更换端口并重启客户端。',
              },
              {
                os: 'macOS',
                command: 'lsof -nP -iTCP:7890 -sTCP:LISTEN',
                purpose: '查看 macOS 上监听 7890 端口（按实际端口替换）的进程名称与监听地址。',
                expected: '输出显示当前代理客户端内核正在 127.0.0.1:7890 或 *:7890 监听。',
                abnormal: '无输出或显示为其他占用进程。',
                nextStep: '检查客户端是否真正启动内核，并核对系统网络代理端口与客户端配置是否一致。',
              },
              {
                os: 'Linux',
                command: "ss -ltnp 'sport = :7890'",
                purpose: '使用 ss 原生过滤条件检查本机 TCP 7890 监听端口（按实际 mixed-port 替换）。',
                expected: '显示匹配端口的 LISTEN 状态、监听地址及进程信息（权限允许时）。',
                abnormal: '没有输出可能表示端口未监听，也可能是端口号不匹配。',
                nextStep: '确认代理内核进程正在运行，且配置中的 mixed-port 与客户端设置一致。',
              },
            ],
            expectedResult: '本机代理端口处于正常监听状态，且与系统代理配置端口一致。',
            nextAction:
              '若端口监听与系统代理均无异常，继续检查 DNS 解析是否能正常解析节点域名。',
          },
          {
            id: 'cc-all-5',
            title: '排查 DNS 解析是否正常',
            detail:
              '大多数节点以域名配置服务器地址；若本机 DNS 或客户端 `dns.nameserver` 无法解析域名，所有节点会同时超时。',
            commands: [
              {
                os: 'Windows',
                command: 'nslookup www.baidu.com 223.5.5.5',
                purpose: '指定公共上游 DNS 测试 Windows 本机能否正常完成域名解析。',
                expected: '返回有效的 IP 地址列表，无超时提示。',
                abnormal: '提示 DNS request timed out 或无法连接 DNS 服务器。',
                nextStep: '检查本地网络是否拦截了 53 端口 UDP DNS；如被限制，请在配置中改用 DoH/DoT 上游 DNS。',
              },
              {
                os: 'macOS / Linux',
                command: 'dig @223.5.5.5 www.baidu.com +short',
                purpose: '通过公共上游 DNS 测试 macOS / Linux 本机域名解析连通性。',
                expected: '直接返回 1 条或多条有效的 IP 地址记录。',
                abnormal: '提示 connection timed out; no servers could be reached 或返回空。',
                nextStep: '检查本机防火墙、路由器 DNS 策略，或在客户端配置中改用加密 DNS（DoH / DoT）。',
              },
            ],
            expectedResult: '本机与客户端上游 DNS 均能在合理时间内返回有效解析结果。',
            nextAction:
              '若 DNS 正常但仍全部超时，进入最后一步查看客户端运行日志定位具体报错。',
          },
          {
            id: 'cc-all-6',
            title: '查看客户端运行日志定位报错关键字',
            detail:
              '将客户端日志级别设为 `info` 或 `debug`，触发一次访问并查看 Logs 面板中记录的出站错误信息（如 `i/o timeout`、`tls handshake`、`EOF`、`connection refused`）。',
            expectedResult: '日志清晰记录了出站尝试及具体失败原因。',
            nextAction:
              '若日志集中出现 `tls` / `x509` 报错，复查系统时间与 TLS 参数；若全部为 `i/o timeout`，可切换手机热点对照判断当前宽带是否整体受限。',
          },
        ],
      },
      {
        id: 'partial-timeout',
        label: 'B. 仅部分节点无法连接',
        symptomSummary:
          '客户端整体可用，部分节点能正常转发流量，但另一部分节点始终超时、报错或无法握手。',
        guidance:
          '局部节点失效通常与特定地区线路波动、单一传输协议受限（例如运营商对 UDP 限速）、端口策略限制、客户端内核不支持新协议字段或节点维护有关，应以可用节点为对照组逐项缩小范围。',
        warningNote:
          '提示：由于已有其他节点正常连接，说明本机系统代理基本工作正常，无需反复重置系统代理。',
        steps: [
          {
            id: 'cc-part-1',
            title: '判断是否只有特定地区节点失效',
            detail:
              '按地区分组（如香港、日本、新加坡、美国、欧洲）各抽选 2~3 个节点依次尝试，观察不可用节点是否集中在同一国家或同一机房线路。',
            expectedResult: '明确故障属于“仅限某一地区/机房”还是“跨地区分散出现”。',
            nextAction:
              '若仅某一地区全部失效，大概率为该区域入口或上游线路波动，可先切换至其他可用地区节点；若跨地区均有失效，继续按协议归类。',
          },
          {
            id: 'cc-part-2',
            title: '判断是否只有特定协议节点失效',
            detail:
              '对比可用节点与不可用节点的协议类型（Shadowsocks、Trojan、VMess、VLESS Reality、Hysteria2、TUIC、WireGuard），观察失败是否集中于某一种协议。',
            expectedResult: '识别出失效节点是否集中于特定协议（尤其是基于 UDP 的 Hysteria2 / TUIC / WireGuard）。',
            nextAction:
              '若仅 UDP 类协议失效而 TCP/TLS 协议正常，通常是当前宽带或校园/企业网限制了 UDP 流量，优先改用 TCP/TLS 节点。',
          },
          {
            id: 'cc-part-3',
            title: '核对不同节点的端口和协议兼容性',
            detail:
              '检查失效节点的 `port`、传输层（`tcp` / `ws` / `grpc`）及 TLS/SNI 设置；部分企业网、校园网或公共 Wi-Fi 仅放行 80 / 443 端口的常规出站流量。',
            expectedResult: '确认失效节点是否集中使用非常用高位端口或特定传输层配置。',
            nextAction:
              '若 443 端口 TLS 节点可用而非常用高位端口全部不通，说明当前网络存在出口端口限制，优先使用 443 端口节点。',
          },
          {
            id: 'cc-part-4',
            title: '确认客户端内核是否支持对应协议',
            detail:
              '核对客户端内置内核类型与版本（如 Mihomo、sing-box、Xray-core）。旧版原版 Clash 内核不支持 VLESS、Reality、Hysteria2、TUIC 等新协议字段。',
            expectedResult: '当前客户端内核明确支持失效节点的协议类型及扩展字段（如 `reality-opts`、`flow`、`alpn`）。',
            nextAction:
              '若日志出现 `unsupported proxy type` 或加载时直接跳过该节点，请升级至最新 Mihomo / sing-box 或活跃维护的客户端版本。',
          },
          {
            id: 'cc-part-5',
            title: '核查节点是否处于维护或已下线状态',
            detail:
              '查看服务提供方公告，并在客户端手动更新一次订阅，排除本地缓存仍指向已更换 IP 或已下线的旧节点配置。',
            expectedResult: '订阅已同步至最新版本，并确认目标节点不在维护公告中。',
            nextAction:
              '若更新订阅后失效节点恢复或已替换为新节点，问题即解决；若仍不可用，执行下一步切换网络对照。',
          },
          {
            id: 'cc-part-6',
            title: '更换网络环境后对照测试',
            detail:
              '将设备从当前宽带/Wi-Fi 切换至手机 4G/5G 热点（或另一运营商网络），仅对照测试刚才失败的同一批节点。',
            expectedResult: '清晰观察更换出口网络后，失效节点是否恢复正常连接。',
            nextAction:
              '若切换热点后立即恢复，说明原网络对特定入口 IP/协议存在限制；若更换网络后依然全部失败，则属于节点服务端故障，需反馈服务提供方。',
          },
        ],
      },
      {
        id: 'core-crash',
        label: 'C. 核心启动失败或报错退出',
        symptomSummary:
          '点击启动后内核进程立即退出、客户端提示 Core 启动失败、配置解析报错，或控制面板无法连接。',
        guidance:
          '核心启动失败属于本地配置格式、内核兼容性、端口占用、系统权限或虚拟网卡驱动问题，与远端节点线路无关。请按“配置语法与格式区分 → 内核版本兼容 → 端口占用 → 权限与安全软件 → 虚拟网卡驱动 → 启动日志”逐项定位。',
        warningNote:
          '警告：不要在未查看日志前盲目重装客户端，先保留报错信息与脱敏配置片段以便快速定位根因。',
        steps: [
          {
            id: 'cc-core-1',
            title: '区分配置格式并校验配置文件语法',
            detail:
              '严格区分当前内核使用的配置格式：Clash YAML / Mihomo YAML（`.yaml`/`.yml`）请脱敏后粘贴到本工具箱“YAML 配置检查”页排查缩进、Tab 与引用错误；sing-box JSON（`.json`）属于严格 JSON 规范，不能当作 Clash/Mihomo YAML 检查，应使用 `sing-box check` 单独校验。',
            commands: [
              {
                os: 'Windows',
                command: 'sing-box.exe check -c config.json',
                purpose: '仅适用于 sing-box JSON 配置文件的本地语法与 Schema 校验（不适用于 Clash/Mihomo YAML）。',
                expected: '命令无报错退出（退出码 0），说明 sing-box JSON 结构有效。',
                abnormal: '输出 JSON 语法行号错误或字段不兼容提示。',
                nextStep: '按报错行号修正 JSON 尾随逗号、引号或字段名；若你使用的是 Clash/Mihomo YAML，请直接使用本工具箱“YAML 配置检查”页。',
              },
              {
                os: 'macOS / Linux',
                command: 'sing-box check -c config.json',
                purpose: '仅适用于 sing-box JSON 配置文件的本地语法与 Schema 校验（不适用于 Clash/Mihomo YAML）。',
                expected: '命令无报错退出（退出码 0）。',
                abnormal: '终端输出具体的 decode/parse 错误位置。',
                nextStep: '按报错修复 JSON 后重启；若使用 Clash/Mihomo YAML，请使用本工具箱“YAML 配置检查”或对应内核的 `-t` 测试参数。',
              },
            ],
            expectedResult: '配置文件格式与目标内核完全匹配，且通过语法与字段引用校验。',
            nextAction:
              '若存在语法错误，修复后重新加载；若语法通过但仍报错退出，继续排查内核版本兼容性（语法通过不等于兼容所有内核版本）。',
          },
          {
            id: 'cc-core-2',
            title: '排查内核版本兼容性与废弃字段',
            detail:
              '确认 Clash YAML、Mihomo YAML 与 sing-box JSON 的字段版本与当前本地内核一致。例如 Mihomo 独有字段无法被旧版原版 Clash 加载，sing-box 主版本升级也常伴随废弃字段移除。',
            expectedResult: '配置中不存在当前内核版本未实现或已移除的配置项。',
            nextAction:
              '若日志提示未知字段或已弃用字段，升级客户端内核或对照官方 Migration 文档调整字段写法。',
          },
          {
            id: 'cc-core-3',
            title: '检查本地监听端口是否被占用',
            detail:
              '检查 `mixed-port`（如 7890 / 7897）与 `external-controller`（如 9090）是否被残留的旧核心进程或其他软件占用。',
            commands: [
              {
                os: 'Windows',
                command: 'netstat -ano | findstr "7890 7897 9090"',
                purpose: '在 Windows 上检查常见代理端口与控制端口是否已被占用，并获取占用进程 PID。',
                expected: '停止客户端后上述端口应无 LISTENING 占用记录。',
                abnormal: '即使客户端已退出，仍有残留 PID 占用目标端口。',
                nextStep: '在任务管理器（详细信息）按 PID 结束残留进程，或在配置文件中更换未占用的端口。',
              },
              {
                os: 'macOS',
                command: 'lsof -nP -iTCP -sTCP:LISTEN | grep -E "7890|7897|9090"',
                purpose: '在 macOS 上检查 7890 / 7897 / 9090 等端口的占用进程。',
                expected: '客户端未运行时无匹配输出。',
                abnormal: '存在旧核心进程或其他应用持续监听同一端口。',
                nextStep: '终止冲突进程或修改配置中的监听端口号后重启核心。',
              },
              {
                os: 'Linux',
                command: "ss -ltnp 'sport = :7890'",
                purpose: '使用 ss 原生过滤条件检查本机 TCP 7890 监听端口（如需排查 7897 / 9090 可替换为对应端口）。',
                expected: '显示匹配端口的 LISTEN 状态、监听地址及进程信息（权限允许时）。',
                abnormal: '没有输出可能表示端口未监听，也可能是端口号不匹配；若客户端未运行时仍有输出，则表示端口被其他进程占用。',
                nextStep: '若存在端口冲突，请停止冲突服务或在配置文件中更换未占用的监听端口。',
              },
            ],
            expectedResult: '目标监听端口与控制端口空闲，无僵尸核心进程冲突。',
            nextAction:
              '若端口无冲突但核心依旧无法启动，继续检查系统权限与安全软件拦截。',
          },
          {
            id: 'cc-core-4',
            title: '核对操作系统权限与安全软件拦截',
            detail:
              '确认内核可执行文件未被杀毒软件/Windows Defender 隔离删除；macOS/Linux 下确认内核文件具备可执行权限（`chmod +x`），启用 TUN/服务模式时具备管理员/Root 权限。',
            expectedResult: '内核二进制文件完整、具备执行权限且未被安全软件拦截。',
            nextAction:
              '若文件被安全软件隔离，核对官方校验值后恢复并添加信任；如提示 permission denied，补齐执行权限或管理员授权。',
          },
          {
            id: 'cc-core-5',
            title: '排查 TUN 虚拟网卡驱动异常',
            detail:
              '若配置默认启用了 `tun.enable: true`，虚拟网卡驱动（Windows 为 Wintun）缺失、版本损坏或与旧驱动冲突会直接导致内核初始化失败并退出。',
            expectedResult: '临时将 `tun.enable` 设为 `false` 验证核心能否正常拉起。',
            nextAction:
              '若关闭 TUN 后核心立即正常启动，说明故障在虚拟网卡驱动或服务模式，请重新安装客户端服务模式或更新完整安装包。',
          },
          {
            id: 'cc-core-6',
            title: '读取核心启动日志定位退出原因',
            detail:
              '打开客户端日志目录查看最近一次启动日志，或在终端直接前台运行核心以捕获退出前最后 10 行 FATAL/ERROR 输出。',
            expectedResult: '定位到精确的退出原因（如 `bind: address already in use`、`parse config error`、`create tun failed`）。',
            nextAction:
              '按精确报错对应处理；如需在 GitHub 提交 Issue 求助，请务必先删除日志中的节点域名、IP、密码与订阅链接。',
          },
        ],
      },
    ],
  },
  {
    id: 'subscription-import-failed',
    title: '导入订阅失败',
    category: '配置与订阅',
    platforms: '全平台',
    summary: '导入或更新订阅链接时出现拉取超时、SSL 报错、解析失败或导入后节点为空。',
    question: '导入订阅时具体遇到了什么现象？',
    branches: [
      {
        id: 'sub-network-error',
        label: '拉取超时 / SSL 报错 / HTTP 403',
        symptomSummary: '客户端无法下载订阅文件，报错表现为连接超时、证书校验失败或状态码异常。',
        guidance: '通常是当前网络无法直连订阅域名、开启了失效代理导致拉取环路，或订阅地址已被重置。',
        steps: [
          {
            id: 'sub-net-1',
            title: '关闭已失效的旧代理避免“代理套代理”',
            detail: '在客户端暂时关闭系统代理与 TUN 模式，或将订阅拉取方式切换为“直连更新”后重试。',
            expectedResult: '更新请求直接经本地网络发出，不再被转发到已失效的旧节点。',
            nextAction: '若关闭旧代理后导入成功，说明此前存在代理环路；若仍超时，继续下一步。',
          },
          {
            id: 'sub-net-2',
            title: '检查订阅链接完整性与空白字符',
            detail: '将订阅链接粘贴到纯文本编辑器核对，确认以 `https://` 开头，无多余空格、换行或中文标点。',
            expectedResult: '链接完整有效，无截断或多余空白。',
            nextAction: '修正后重试；若返回 403/404，前往官方后台核对订阅链接是否已重置。',
          },
          {
            id: 'sub-net-3',
            title: '核对系统时间并尝试切换网络拉取',
            detail: '确认本机时间准确（避免 SSL 证书报错），并尝试切换手机热点或备用网络拉取订阅。',
            expectedResult: '更换网络或校准时间后能正常下载订阅内容。',
            nextAction: '若仅在原网络被阻断，可向服务提供方获取备用订阅域名或离线导入配置文件。',
          },
        ],
      },
      {
        id: 'sub-format-mismatch',
        label: '解析失败 / Invalid YAML / 节点数为 0',
        symptomSummary: '订阅链接可以下载，但客户端提示格式错误、YAML/JSON 解析失败或导入后节点列表为空。',
        guidance: '最常见原因是订阅输出格式与客户端不匹配（例如把 Base64 订阅或 sing-box JSON 导入了 Clash/Mihomo YAML 客户端，或接口返回了 HTML 错误页）。',
        steps: [
          {
            id: 'sub-fmt-1',
            title: '严格核对客户端对应的配置格式',
            detail:
              'Clash Verge Rev / Mihomo / Stash 使用 Clash YAML 或 Mihomo YAML；sing-box 使用严格 JSON 格式；v2rayN / v2rayNG / Shadowrocket 常使用通用 Base64 订阅。不同格式不能直接混用。',
            expectedResult: '从服务商后台复制了与当前客户端格式严格对应的订阅链接。',
            nextAction: '若此前复制了其他客户端格式，更换对应专用链接重新导入。',
          },
          {
            id: 'sub-fmt-2',
            title: '确认返回内容不是 HTML 错误页或空响应',
            detail: '订阅失效或被拦截时，服务端可能返回 HTML 提示页导致 YAML/JSON 解析器报语法错误。',
            expectedResult: '返回内容为有效的 YAML（含 `proxies:`）、JSON（含 `outbounds`）或有效节点串，而非 `<html>`。',
            nextAction: '若返回 HTML 错误页，联系服务提供方确认订阅地址状态。',
          },
          {
            id: 'sub-fmt-3',
            title: '使用对应格式的本地检查工具定位结构错误',
            detail:
              '若为 Clash / Mihomo YAML，脱敏后粘贴到本工具箱“YAML 配置检查”页定位出错行号；若为 sing-box JSON，使用 `sing-box check -c config.json` 校验。',
            expectedResult: '明确找出非法缩进、重复节点名或缺失字段。',
            nextAction: '将脱敏后的报错位置反馈给订阅提供方，或通过客户端覆写功能临时修正。',
          },
        ],
      },
    ],
  },
  {
    id: 'dns-anomaly',
    title: 'DNS 解析异常',
    category: 'DNS 与路由',
    platforms: '全平台',
    summary: '浏览器提示 ERR_NAME_NOT_RESOLVED、域名无法解析或 Fake-IP 导致部分软件异常。',
    question: 'DNS 异常主要表现为以下哪种情况？',
    branches: [
      {
        id: 'all-dns-fail',
        label: '全部或大部分域名无法解析',
        symptomSummary: '无论国内还是海外站点都提示找不到服务器 IP 地址（NXDOMAIN / DNS 超时）。',
        guidance: '优先检查本机网卡是否残留了 127.0.0.1 / 198.18.0.2 等本地 DNS 地址，以及客户端上游 `nameserver` 是否可达。',
        steps: [
          {
            id: 'dns-all-1',
            title: '检查系统网卡当前 DNS 配置',
            detail: '查看当前活跃网卡的 DNS 服务器地址，确认未在客户端退出后残留无效的本地虚拟 DNS。',
            commands: [
              {
                os: 'Windows',
                command: 'ipconfig /all',
                purpose: '查看 Windows 各网卡当前的 DNS 服务器配置。',
                expected: '活跃网卡 DNS 为路由器网关或正常公共 DNS。',
                abnormal: '客户端已关闭但 DNS 仍固定为 127.0.0.1 或 198.18.0.2。',
                nextStep: '在网络适配器属性中恢复“自动获取 DNS 服务器地址”后重试。',
              },
              {
                os: 'macOS',
                command: 'scutil --dns',
                purpose: '查看 macOS 系统当前生效的 DNS 解析器列表。',
                expected: 'resolver #1 显示有效的局域网网关或公共 DNS。',
                abnormal: '残留失效的本地回环或虚拟网卡 DNS 地址。',
                nextStep: '前往“系统设置 → 网络 → DNS”清理残留条目后重新测试。',
              },
              {
                os: 'Linux',
                command: 'resolvectl status',
                purpose: '查看 Linux systemd-resolved 当前各网卡的 DNS 配置（无 systemd 时可查看 /etc/resolv.conf）。',
                expected: 'Current DNS Server 为可达的上游 DNS 地址。',
                abnormal: '指向已停止服务的本地监听地址或为空。',
                nextStep: '重启 NetworkManager / systemd-resolved 或恢复默认 DHCP DNS。',
              },
            ],
            expectedResult: '网卡 DNS 配置正常，无残留失效虚拟 DNS。',
            nextAction: '若网卡 DNS 正常但仍解析失败，继续验证系统级解析链路。',
          },
          {
            id: 'dns-all-2',
            title: '验证系统默认 DNS 解析链路',
            detail: '使用系统终端查询常规域名，确认解析响应是否正常。',
            commands: [
              {
                os: 'Windows',
                command: 'nslookup example.com',
                purpose: '使用 Windows 当前系统默认 DNS 解析 example.com。',
                expected: '返回有效的 IPv4/IPv6 地址，响应迅速。',
                abnormal: '提示 DNS request timed out 或 Non-existent domain。',
                nextStep: '继续执行步骤 3 刷新 DNS 缓存，并检查客户端 `dns.nameserver` 是否可达。',
              },
              {
                os: 'macOS / Linux',
                command: 'dig example.com +short',
                purpose: '使用 macOS / Linux 当前系统默认 DNS 解析 example.com。',
                expected: '返回有效的 IP 地址记录。',
                abnormal: '超时无输出或返回错误状态。',
                nextStep: '刷新本地 DNS 缓存并核对配置中的上游 DNS 服务器是否可用。',
              },
            ],
            expectedResult: '系统默认 DNS 能迅速返回有效 IP 地址。',
            nextAction: '若系统层正常但仅客户端开启后失败，检查配置中的 `dns.nameserver` 与 `fallback` 设置。',
          },
          {
            id: 'dns-all-3',
            title: '刷新操作系统与浏览器 DNS 缓存',
            detail: '清理系统旧缓存，并在 Chromium 内核浏览器访问 `chrome://net-internals/#dns` 点击 Clear host cache。',
            commands: [
              {
                os: 'Windows',
                command: 'ipconfig /flushdns',
                purpose: '清空 Windows 本地 DNS 解析程序缓存。',
                expected: '提示“已成功刷新 DNS 解析缓存”。',
                abnormal: '提示服务未运行或权限受限。',
                nextStep: '重新打开网页测试；若仍失败，更换客户端 `dns.nameserver` 为可用上游后重载配置。',
              },
              {
                os: 'macOS',
                command: 'sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder',
                purpose: '清空 macOS 本地 DNS 缓存并重载 mDNSResponder。',
                expected: '命令无报错执行完成。',
                abnormal: '提示权限不足（需输入管理员密码）。',
                nextStep: '清缓存后重新测试域名解析。',
              },
              {
                os: 'Linux',
                command: 'sudo resolvectl flush-caches',
                purpose: '清空 Linux systemd-resolved 本地 DNS 缓存。',
                expected: '命令无报错退出。',
                abnormal: '若系统未使用 systemd-resolved，提示命令不存在。',
                nextStep: '按本机发行版对应 DNS 服务（如 nscd / dnsmasq）刷新缓存并复测。',
              },
            ],
            expectedResult: '旧 DNS 缓存已清理，重新访问时触发全新解析。',
            nextAction: '若刷新缓存后依旧无法解析，检查客户端 `dns.nameserver` 是否填写了不可达的上游地址。',
          },
        ],
      },
      {
        id: 'fakeip-issue',
        label: '解析返回 198.18.x.x 且部分应用异常',
        symptomSummary: '网页基本正常，但部分游戏、企业内网工具、SSH 或 P2P 应用连接失败，且域名解析到了 198.18.0.0/16 网段。',
        guidance: '这是 Clash / Mihomo `enhanced-mode: fake-ip` 的常见兼容场景，需将不兼容 Fake-IP 的域名加入 `fake-ip-filter` 或切换为 `redir-host`。',
        steps: [
          {
            id: 'dns-fake-1',
            title: '确认异常域名是否命中了 Fake-IP 地址池',
            detail: '在终端对故障应用连接的域名执行解析查询，确认返回结果是否落在 `198.18.x.x` 段内。',
            commands: [
              {
                os: 'Windows',
                command: 'nslookup time.windows.com',
                purpose: '检查 Windows 下目标域名是否被映射到了 198.18.x.x 虚拟地址池。',
                expected: '若返回 198.18.x.x，即可确认当前命中了 Fake-IP 模式。',
                abnormal: '返回真实公网 IP 但应用仍异常，说明根因并非 Fake-IP。',
                nextStep: '确认为 198.18.x.x 后按步骤 2 加入 `fake-ip-filter`；若为真实 IP，请转至其他场景排查。',
              },
              {
                os: 'macOS / Linux',
                command: 'dig time.apple.com +short',
                purpose: '检查 macOS / Linux 下目标域名是否被映射到了 198.18.x.x 虚拟地址池。',
                expected: '若返回 198.18.x.x，说明当前命中了 Fake-IP 模式。',
                abnormal: '返回真实公网 IP。',
                nextStep: '确认为 Fake-IP 导致不兼容后，将其加入 `fake-ip-filter` 白名单。',
              },
            ],
            expectedResult: '确认目标域名是否被 Fake-IP 接管。',
            nextAction: '若确认为 198.18.x.x 导致应用校验失败，按步骤 2 配置过滤规则。',
          },
          {
            id: 'dns-fake-2',
            title: '在配置中补充 fake-ip-filter 过滤规则',
            detail: '在 Clash / Mihomo 的 `dns.fake-ip-filter` 中添加该应用域名、局域网后缀（`*.lan`、`*.local`）及时间同步域名。',
            expectedResult: '重载配置并清缓存后，白名单域名返回真实 IP 地址。',
            nextAction: '若涉及大量内网域名难以逐一列举，可尝试切换为 `redir-host` 模式做对照测试。',
          },
          {
            id: 'dns-fake-3',
            title: '清理系统 DNS 缓存并重启目标应用',
            detail: '应用进程自身可能缓存了旧的 198.18.x.x 地址，修改配置后需刷新系统 DNS 并重启对应应用。',
            expectedResult: '目标应用获取到真实解析结果并恢复正常通信。',
            nextAction: '若返回真实 IP 后仍无法连接，请转至“连接成功但无法访问网络”或“TUN 模式相关问题”继续排查。',
          },
        ],
      },
    ],
  },
  {
    id: 'connected-no-internet',
    title: '连接成功但无法访问网络',
    category: '基础连接',
    platforms: '全平台',
    summary: '客户端已启动且节点看似正常，但浏览器或应用无法打开网页。',
    question: '当前客户端的流量接管方式是？',
    branches: [
      {
        id: 'cni-sys-proxy',
        label: '系统代理模式（System Proxy）',
        symptomSummary: '客户端开启了系统代理，但浏览器打开网页一直转圈或提示代理服务器拒绝连接。',
        guidance: '重点核对系统代理端口是否与客户端监听端口一致、浏览器扩展是否劫持代理，以及策略组是否误选 REJECT。',
        steps: [
          {
            id: 'cni-sp-1',
            title: '核对客户端监听端口与系统代理端口一致',
            detail: '确认客户端 `mixed-port`（如 7890 / 7897）与操作系统代理设置中的端口完全一致。',
            commands: [
              {
                os: 'Windows',
                command: 'netstat -ano | findstr :7890',
                purpose: '确认 Windows 本地 7890 端口（按实际端口替换）正在被客户端监听。',
                expected: '存在 127.0.0.1:7890 的 LISTENING 记录。',
                abnormal: '无监听记录，说明客户端未在该端口启动代理。',
                nextStep: '重新开启客户端系统代理或修正监听端口后重试。',
              },
              {
                os: 'macOS',
                command: 'lsof -nP -iTCP:7890 -sTCP:LISTEN',
                purpose: '确认 macOS 本地 7890 端口（按实际端口替换）正在被客户端监听。',
                expected: '显示当前代理核心进程处于 LISTEN 状态。',
                abnormal: '无输出或进程不匹配。',
                nextStep: '检查客户端端口设置与 macOS 系统网络代理端口是否一致。',
              },
              {
                os: 'Linux',
                command: "ss -ltnp 'sport = :7890'",
                purpose: '使用 ss 原生过滤条件检查本机 TCP 7890 监听端口（按实际端口替换）。',
                expected: '显示匹配端口的 LISTEN 状态、监听地址及进程信息（权限允许时）。',
                abnormal: '没有输出可能表示端口未监听，也可能是端口号不匹配。',
                nextStep: '核对客户端配置端口及桌面环境/环境变量中的代理端口设置。',
              },
            ],
            expectedResult: '系统代理指向的本地端口确由当前客户端监听。',
            nextAction: '若端口一致，继续检查浏览器扩展是否覆盖了系统代理。',
          },
          {
            id: 'cni-sp-2',
            title: '排查浏览器代理插件冲突',
            detail: '检查浏览器是否安装了 SwitchyOmega、ZeroOmega 或其他 VPN 扩展并固定指向了旧端口。',
            expectedResult: '浏览器扩展已切换为“系统代理”或暂时禁用。',
            nextAction: '若禁用扩展后网页恢复，重新校准扩展内的端口号；若仍无法访问，执行命令行最小测试。',
          },
          {
            id: 'cni-sp-3',
            title: '通过本地代理端口执行最小 HTTP 连通测试',
            detail: '在终端显式指定本地代理端口发送一次 HEAD 请求（端口请替换为实际 `mixed-port`），以区分代理链路问题与浏览器自身问题。',
            commands: [
              {
                os: 'Windows',
                command: 'curl.exe -I -x http://127.0.0.1:7890 https://www.gstatic.com/generate_204',
                purpose: '在 Windows PowerShell/CMD 中绕过浏览器直接经本地代理端口发起 HEAD 请求（注意使用 curl.exe 避免 PowerShell 别名差异）。',
                expected: '返回 HTTP/1.1 204 No Content（或 HTTP/2 204）。',
                abnormal: '提示 Failed to connect to 127.0.0.1、Proxy CONNECT aborted 或超时。',
                nextStep: '若返回 204 但浏览器打不开，排查浏览器设置与扩展；若命令也失败，检查策略组是否误选 REJECT 或更换可用节点。',
              },
              {
                os: 'macOS / Linux',
                command: 'curl -I -x http://127.0.0.1:7890 https://www.gstatic.com/generate_204',
                purpose: '在 macOS / Linux 终端中直接经本地代理端口发起 HEAD 请求验证代理转发链路。',
                expected: '返回 HTTP/2 204 或 HTTP/1.1 204。',
                abnormal: '连接本地端口被拒、TLS 握手失败或超时。',
                nextStep: '若返回 204，说明代理链路正常，重点排查浏览器；若失败，检查客户端策略组与节点可用性。',
              },
            ],
            expectedResult: '命令行返回 204 状态头，证明本地代理转发链路正常。',
            nextAction: '根据命令返回结果，分别定位浏览器设置或客户端策略组/节点故障。',
          },
        ],
      },
      {
        id: 'cni-tun-mode',
        label: 'TUN 虚拟网卡模式',
        symptomSummary: '开启了 TUN 模式后所有应用或部分应用无法联网，客户端 Connections 面板无有效流量或全为超时。',
        guidance: '重点排查多虚拟网卡路由冲突、系统防火墙拦截以及 TUN 协议栈（`system` / `gvisor` / `mixed`）兼容性。',
        steps: [
          {
            id: 'cni-tun-1',
            title: '确认未同时运行其他 VPN 或加速器',
            detail: '关闭公司 VPN、游戏加速器或第二个代理工具的 TUN 开关，避免多张虚拟网卡抢占默认路由。',
            expectedResult: '系统中仅保留一个活跃的虚拟网卡代理接管流量。',
            nextAction: '若关闭冲突软件后恢复联网，后续请避免同时启用两个 TUN 工具。',
          },
          {
            id: 'cni-tun-2',
            title: '检查客户端 Connections 面板流量流向',
            detail: '打开浏览器访问目标站点，观察客户端 Connections 面板是否出现对应连接记录及命中的规则策略。',
            expectedResult: '能看到实时请求记录，且命中的策略组不是 `REJECT`。',
            nextAction: '若面板完全无任何流量记录，说明系统路由未指向 TUN 网卡，检查 `auto-route: true` 与管理员权限。',
          },
          {
            id: 'cni-tun-3',
            title: '切换 TUN 协议栈并核对防火墙放行',
            detail: '将配置中的 `tun.stack` 在 `mixed`、`system`、`gvisor` 之间切换测试，并检查系统防火墙是否拦截了内核出站。',
            expectedResult: '切换合适协议栈并放行后，浏览器与命令行均可正常通信。',
            nextAction: '若仅 TUN 模式下失败而系统代理模式正常，可先切回系统代理，再参阅“TUN 模式相关问题”深入排查。',
          },
        ],
      },
    ],
  },
  {
    id: 'windows-system-proxy',
    title: 'Windows 系统代理异常',
    category: 'Windows 专项',
    platforms: 'Windows',
    summary: 'Windows 退出客户端后浏览器断网、系统代理残留或命令行/UWP 应用不走代理。',
    question: 'Windows 环境下遇到的是哪种现象？',
    branches: [
      {
        id: 'win-proxy-stuck',
        label: '退出客户端后浏览器断网（代理残留）',
        symptomSummary: '代理软件关闭或崩溃后，系统代理开关仍保持开启，导致浏览器提示 ERR_PROXY_CONNECTION_FAILED。',
        guidance: '客户端非正常退出时未恢复 Windows WinINet 注册表设置，手动关闭系统代理并核对 WinHTTP 即可恢复。',
        steps: [
          {
            id: 'win-stuck-1',
            title: '关闭 Windows 设置中的手动代理服务器',
            detail: '打开 Windows 设置 → 网络和 Internet → 代理，关闭“使用代理服务器”，并确认自动配置脚本（PAC）已关闭。',
            expectedResult: '手动代理开关变为关闭状态，浏览器可立即恢复直连上网。',
            nextAction: '若关闭后又被自动打开，检查后台是否仍有未退出的代理客户端或浏览器扩展在持续写入设置。',
          },
          {
            id: 'win-stuck-2',
            title: '检查并重置 WinHTTP 系统服务代理',
            detail: '部分系统服务与更新程序读取 WinHTTP 代理而非 WinINet，通过命令行核查是否存在残留。',
            commands: [
              {
                os: 'Windows',
                command: 'netsh winhttp show proxy',
                purpose: '查看 Windows WinHTTP 当前代理配置。',
                expected: '显示“直接访问(没有代理服务器)”。',
                abnormal: '显示残留的 127.0.0.1 代理地址与端口。',
                nextStep: '以管理员身份运行 netsh winhttp reset proxy 清除残留配置。',
              },
            ],
            expectedResult: 'WinHTTP 代理恢复为直接访问状态。',
            nextAction: '清除后重新测试系统更新与直连网络访问。',
          },
        ],
      },
      {
        id: 'win-cli-no-proxy',
        label: '浏览器正常但终端 / Git / UWP 应用不走代理',
        symptomSummary: 'Chrome/Edge 可以正常通过代理访问，但 PowerShell、Git、npm 或 Microsoft Store 无法连接。',
        guidance: 'Windows 系统代理仅对遵循 WinINet 的传统桌面应用生效；终端 CLI 需配置环境变量，UWP 应用需开启回环豁免，或直接启用 TUN 模式。',
        steps: [
          {
            id: 'win-cli-1',
            title: '为当前 PowerShell 会话配置临时代理环境变量',
            detail: '在当前 PowerShell 窗口设置代理变量（将 7890 替换为你的实际监听端口）后重试 CLI 命令。',
            commands: [
              {
                os: 'Windows',
                command: '$env:HTTPS_PROXY="http://127.0.0.1:7890"; $env:HTTP_PROXY="http://127.0.0.1:7890"',
                purpose: '在当前 Windows PowerShell 会话中临时启用 HTTP/HTTPS 代理环境变量。',
                expected: '执行无报错，随后同一窗口内的 git / npm / curl.exe 流量走本地代理。',
                abnormal: 'CLI 仍报错连接失败或连接被拒。',
                nextStep: '确认端口号与客户端 mixed-port 一致；如需全局接管所有终端工具，建议改用 TUN 模式。',
              },
            ],
            expectedResult: '当前 PowerShell 会话中的终端工具流量正常经本地代理转发。',
            nextAction: '若希望无需每次手动设置变量，可改用 TUN 模式或按需配置 Git 代理。',
          },
          {
            id: 'win-cli-2',
            title: '为 Microsoft Store 等 UWP 应用开启回环豁免',
            detail: 'Windows 安全沙箱默认禁止 UWP 应用访问 127.0.0.1，请在客户端工具栏中使用“UWP 回环豁免”功能勾选对应应用。',
            expectedResult: '豁免后 UWP 应用可以正常通过本地代理端口联网。',
            nextAction: '若仍受限，直接开启 TUN 模式绕过 127.0.0.1 回环限制。',
          },
        ],
      },
    ],
  },
  {
    id: 'tun-mode-issues',
    title: 'TUN 模式相关问题',
    category: 'TUN 与虚拟网卡',
    platforms: 'Windows / macOS / Linux',
    summary: 'TUN 开关无法开启、提示权限不足，或开启后与 Docker / WSL / 公司 VPN 冲突。',
    question: '开启或使用 TUN 模式时遇到了哪种问题？',
    branches: [
      {
        id: 'tun-cannot-enable',
        label: '开关无法打开或提示权限不足',
        symptomSummary: '点击 TUN 开关后立即弹回关闭状态，或提示安装服务失败、无法创建虚拟网卡。',
        guidance: '创建系统级虚拟网卡必须具备管理员/Root 权限，且需要系统放行虚拟网卡驱动（Windows 为 Wintun）。',
        steps: [
          {
            id: 'tun-en-1',
            title: '安装客户端 Service Mode 或以管理员权限运行',
            detail: '在 Clash Verge Rev 等客户端设置中检查 Service Mode 状态；未安装时点击安装服务，或以管理员/Root 权限启动客户端。',
            expectedResult: '服务模式状态显示已激活/运行中，具备创建虚拟网卡的权限。',
            nextAction: '若安装服务失败，检查系统杀毒软件是否拦截了服务安装程序。',
          },
          {
            id: 'tun-en-2',
            title: '确认配置中已正确启用 auto-route 与 auto-detect-interface',
            detail: '核对 Clash / Mihomo YAML 中的 `tun` 配置段，确保包含 `auto-route: true` 与 `auto-detect-interface: true`。',
            expectedResult: '开启 TUN 后，系统网络接口列表中出现新的虚拟网卡。',
            nextAction: '若虚拟网卡已创建但无法上网，切换至“开启后断网或与 VPN/容器冲突”分支继续排查。',
          },
        ],
      },
      {
        id: 'tun-conflict',
        label: '开启后断网或与 Docker / WSL / 公司 VPN 冲突',
        symptomSummary: 'TUN 开启后本机断网，或导致公司内网、WSL2、Docker 容器无法通信。',
        guidance: '多张虚拟网卡同时接管默认路由会产生路由表冲突，需要排查路由优先级并排除内网网段。',
        steps: [
          {
            id: 'tun-cf-1',
            title: '查看本机路由表确认默认出口是否冲突',
            detail: '在对应操作系统的终端打印路由表，检查默认路由是否同时存在多个高优先级虚拟网卡网关。',
            commands: [
              {
                os: 'Windows',
                command: 'route print',
                purpose: '查看 Windows IPv4/IPv6 路由表及默认路由跃点数。',
                expected: '默认路由清晰指向唯一活跃出口，内网网段路由未被错误劫持。',
                abnormal: '同时存在公司 VPN 与代理 TUN 两条冲突默认路由。',
                nextStep: '停用其中一个虚拟网卡，或在代理配置中通过 route-exclude-address 排除内网网段。',
              },
              {
                os: 'macOS',
                command: 'netstat -rn',
                purpose: '查看 macOS 内核路由表与各 utun 虚拟接口路由。',
                expected: 'default 路由与内网路由指向明确、无多重冲突 utun。',
                abnormal: '多个 utun 接口同时接管相同网段或默认路由。',
                nextStep: '关闭冲突 VPN 客户端或排除内网 CIDR 后重试。',
              },
              {
                os: 'Linux',
                command: 'ip route show',
                purpose: '查看 Linux 主路由表及默认出口设备。',
                expected: '默认出口清晰且 Docker/局域网网段直连路由保留完好。',
                abnormal: '默认路由冲突或容器网段（如 172.17.0.0/16）被误导向 TUN。',
                nextStep: '在配置中排除容器与局域网网段，或改用系统代理模式。',
              },
            ],
            expectedResult: '清晰识别出当前生效的默认出口网卡与内网路由条目。',
            nextAction: '根据路由表排除冲突虚拟网卡或补充 `route-exclude-address`。',
          },
          {
            id: 'tun-cf-2',
            title: '检查 dns-hijack 与 TUN 协议栈兼容性',
            detail: '在 TUN 配置中保留标准 `dns-hijack: ["any:53"]`，并在必要时切换 `tun.stack`（`mixed` / `system` / `gvisor`）。',
            expectedResult: '本机上网与 Docker/WSL2 内部网络互不干扰。',
            nextAction: '若仅在特定开发环境冲突，可在开发时段切换为系统代理模式按需分流。',
          },
        ],
      },
    ],
  },
  {
    id: 'ios-client-issues',
    title: 'iOS 客户端连接异常',
    category: '移动端排查',
    platforms: 'iOS / iPadOS',
    summary: 'Shadowrocket、Stash 或 Quantumult X 在 iOS 上无法开启 VPN、断流或无法打开网页。',
    question: 'iOS 设备上的具体故障表现是？',
    branches: [
      {
        id: 'ios-vpn-perm',
        label: '无法开启 VPN 开关或配置异常',
        symptomSummary: '打开客户端开关后系统状态栏未出现 VPN 图标，或反复弹窗要求授权。',
        guidance: '通常是 iOS 系统 VPN 描述文件损坏、屏幕使用时间限制或未授予无线/蜂窝数据权限。',
        steps: [
          {
            id: 'ios-perm-1',
            title: '检查 iOS 无线局域网与蜂窝数据权限',
            detail: '前往 iOS 设置 → 找到对应客户端 → 确认已允许“无线局域网与蜂窝数据”，并检查是否开启了 iCloud 专用代理冲突。',
            expectedResult: '客户端具备完整的本地与移动网络访问权限。',
            nextAction: '权限开启后重新尝试连接；若开关仍无反应，执行下一步重置 VPN 描述文件。',
          },
          {
            id: 'ios-perm-2',
            title: '删除并重建系统 VPN 描述文件',
            detail: '前往 iOS 设置 → 通用 → VPN 与设备管理 → VPN，删除故障客户端的旧描述文件，再回到客户端重新点击连接授权。',
            expectedResult: '系统重新弹出 VPN 配置授权并成功激活状态栏 VPN 图标。',
            nextAction: '若图标出现后运行片刻自动断开，请切换至“运行一段时间后自动断开”分支排查内存上限问题。',
          },
        ],
      },
      {
        id: 'ios-memory',
        label: '运行一段时间后自动断开（OOM）',
        symptomSummary: '刚连接时正常，但后台运行几分钟或打开大量网页后 VPN 图标突然消失。',
        guidance: 'iOS 对 Network Extension（NEPacketTunnelProvider）有严格内存上限，规则集过大、Geo 数据库冗余或过多脚本容易触发系统强制回收。',
        steps: [
          {
            id: 'ios-mem-1',
            title: '精简过大的分流规则集与冗余模块',
            detail: '停用非必需的大型广告拦截列表、冗余 Rewrite 脚本及重复的远端 Rule-Set，仅保留核心分流规则。',
            expectedResult: '扩展进程内存占用显著下降，不再频繁触发后台闪退。',
            nextAction: '若精简后恢复稳定，后续新增规则时注意控制总条目规模。',
          },
          {
            id: 'ios-mem-2',
            title: '关闭低数据模式并检查节点协议开销',
            detail: '在当前 Wi-Fi/蜂窝网络详情中关闭“低数据模式”，并对照测试较轻量的协议节点。',
            expectedResult: '锁屏或切后台后连接保持稳定，不再短时间掉线。',
            nextAction: '若仅特定协议断开，切换至其他协议节点并核对客户端是否为 App Store 最新版本。',
          },
        ],
      },
    ],
  },
  {
    id: 'android-client-issues',
    title: 'Android 客户端连接异常',
    category: '移动端排查',
    platforms: 'Android',
    summary: 'v2rayNG、Mihomo 系或 sing-box Android 客户端后台断流、部分 App 无法联网或 DNS 冲突。',
    question: 'Android 设备上遇到的是哪种情况？',
    branches: [
      {
        id: 'android-bg-kill',
        label: '锁屏或切后台几分钟后断流',
        symptomSummary: '前台测试正常，但切到后台或息屏一段时间后代理自动中断、通知栏常驻图标消失。',
        guidance: 'Android 定制系统的后台省电策略会主动清理代理服务进程。',
        steps: [
          {
            id: 'and-bg-1',
            title: '关闭客户端电池优化并允许后台高耗电',
            detail: '进入系统设置 → 应用管理 → 目标客户端 → 耗电/电池管理，设为“无限制”并开启“允许自启动”与“允许后台活动”。',
            expectedResult: '系统不再在息屏时挂起或强杀客户端服务进程。',
            nextAction: '同时在最近任务视图中将客户端卡片下拉锁定，再息屏 5 分钟复测。',
          },
          {
            id: 'and-bg-2',
            title: '核实未同时启用其他 VPN 应用',
            detail: 'Android 系统同一时间仅允许一个活跃的 VpnService，检查是否安装了广告拦截 VPN 或公司 VPN 在后台抢占通道。',
            expectedResult: '仅保留一个代理客户端处于活跃 VPN 状态。',
            nextAction: '若前台使用中也存在部分 App 无法联网，请切换至“部分应用无法联网或 DNS 冲突”分支。',
          },
        ],
      },
      {
        id: 'android-app-bypass',
        label: '部分应用无法联网或 DNS 冲突',
        symptomSummary: '客户端运行正常，但个别 App 无法加载、国内应用变慢或本地局域网设备无法访问。',
        guidance: '重点排查分应用代理（Per-App Proxy）黑白名单、局域网绕过开关以及系统“私人 DNS（DoT）”冲突。',
        steps: [
          {
            id: 'and-app-1',
            title: '排查 Android 系统“私人 DNS”冲突',
            detail: '前往系统设置 → 网络和互联网 → 私人 DNS，暂时切换为“关闭”或“自动”后测试目标应用。',
            expectedResult: '排除系统级 DoT 与客户端内置 DNS 分流互相干扰。',
            nextAction: '若关闭私人 DNS 后恢复正常，保持由客户端统一接管 DNS 即可。',
          },
          {
            id: 'and-app-2',
            title: '核对分应用代理名单与局域网绕过设置',
            detail: '检查客户端“分应用代理”设置，确认目标 App 未被误加入绕过/拦截名单，并开启“绕过局域网地址”。',
            expectedResult: '国内/局域网应用直连顺畅，目标应用按预期走代理。',
            nextAction: '若仅单个海外 App 异常，确认该 App 是否要求 UDP 转发并检查所选节点是否支持 UDP。',
          },
        ],
      },
    ],
  },
  {
    id: 'latency-packet-loss',
    title: '网络延迟和丢包问题',
    category: '性能与稳定性',
    platforms: '全平台',
    summary: '网页加载慢、视频缓冲卡顿、SSH/游戏频繁断连或延迟抖动明显。',
    question: '延迟高或卡顿现象是否同时影响直连国内站点？',
    branches: [
      {
        id: 'local-isp-issue',
        label: '直连站点也变慢、卡顿或掉线',
        symptomSummary: '关闭代理后访问常规国内网站同样延迟高或偶发断网。',
        guidance: '问题位于本地无线信号、网线、路由器负载或宽带接入层，应优先排查局域网与光猫，而非频繁更换节点。',
        steps: [
          {
            id: 'lat-loc-1',
            title: '测试本机到默认网关（路由器）的稳定性',
            detail: '向本地路由器网关（常见如 192.168.1.1 或 192.168.0.1，请按实际网关替换）执行连续 10 次 Ping，观察局域网是否丢包或剧烈抖动。',
            commands: [
              {
                os: 'Windows',
                command: 'ping -n 10 192.168.1.1',
                purpose: '在 Windows 上测试本机到局域网默认网关的延迟抖动与丢包率。',
                expected: '延迟稳定在 1~5ms，丢失 = 0%。',
                abnormal: '延迟忽高忽低（>30ms）或出现丢包/请求超时。',
                nextStep: '切换 5GHz Wi-Fi、改用有线网线或重启路由器后再测。',
              },
              {
                os: 'macOS / Linux',
                command: 'ping -c 10 192.168.1.1',
                purpose: '在 macOS / Linux 上测试本机到局域网默认网关的延迟抖动与丢包率。',
                expected: '0.0% packet loss，avg 延迟处于个位数毫秒。',
                abnormal: '存在丢包或延迟显著波动。',
                nextStep: '优先排查本地无线干扰、网卡驱动或路由器负载。',
              },
            ],
            expectedResult: '局域网网关延迟稳定在 1~5ms 且丢包率为 0%。',
            nextAction: '若局域网网关本身丢包，先修复本地网络；若网关完全稳定，继续排查上行带宽占用。',
          },
          {
            id: 'lat-loc-2',
            title: '排查后台上行带宽占满（Bufferbloat）',
            detail: '检查本机或局域网内是否有网盘同步、BT/PT 下载、云备份或大文件上传占满宽带上行带宽。',
            expectedResult: '暂停大流量上传下载后，整体网页响应与 Ping 抖动明显下降。',
            nextAction: '若直连完全恢复正常但走代理依然卡顿，切换至“仅走代理时高延迟或丢包”分支。',
          },
        ],
      },
      {
        id: 'proxy-only-issue',
        label: '仅走代理时高延迟或丢包',
        symptomSummary: '直连国内站点完全正常，但通过代理访问海外站点或终端工具时明显卡顿、断流。',
        guidance: '通常由晚高峰国际出口拥塞、运营商对 UDP/QUIC 限速（QoS）、误开全局模式或自动测速间隔过短引起。',
        steps: [
          {
            id: 'lat-prx-1',
            title: '核对客户端运行模式是否为 rule（规则分流）',
            detail: '确认客户端处于 `rule` 模式而非 `global`（全局模式），防止国内流量或 CDN 资源绕路产生额外延迟。',
            expectedResult: '国内流量直连，仅需代理的域名走目标策略组。',
            nextAction: '若此前误开全局模式，切回 `rule` 后立即复测；若原本就是规则模式，继续下一步。',
          },
          {
            id: 'lat-prx-2',
            title: '对照测试 TCP/TLS 节点与 UDP 协议节点',
            detail: '部分宽带在晚高峰会对 UDP 流量限速（影响 Hysteria2 / TUIC / WireGuard），请分别测试同地区的 TCP 类与 UDP 类节点。',
            expectedResult: '识别出当前网络时段下更稳定的传输协议类型。',
            nextAction: '若 UDP 节点丢包严重而 TCP 节点稳定，在晚高峰优先选用 TCP/TLS 线路。',
          },
          {
            id: 'lat-prx-3',
            title: '检查 url-test 测速间隔与节点地理距离',
            detail: '确认策略组 `interval` 不低于 300 秒（避免高频测速触发频繁切节点断连），并优先选择物理距离较近的地区节点。',
            expectedResult: '连接不再因频繁自动切换节点而中断，延迟保持平稳。',
            nextAction: '若更换协议与近距离地区节点后仍持续丢包，建议结合手机热点对照排查是否为本地宽带国际出口拥塞。',
          },
        ],
      },
    ],
  },
];
