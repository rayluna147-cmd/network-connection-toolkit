# SEO 关键词与独立页面映射矩阵（V2.2）

所有独立静态页面均部署于 `https://rayluna147-cmd.github.io/network-connection-toolkit/` 路径下，避免关键词堆砌在首页，确保每个核心搜索意图都有专属可索引页面、明确内链与配套在线工具。

| 专题分组 | 核心关键词 | 搜索意图 | 目标页面 URL（相对项目根路径） | 配套工具内链 |
| --- | --- | --- | --- | --- |
| 工具门户 | Network Connection Toolkit、Clash 配置检查工具 | 直接使用在线本地工具 | `/` | `#/validator`、`#/troubleshoot`、`#/clients` |
| 教程总索引 | 网络故障排查教程、Clash Mihomo 文档 | 浏览全部技术专题 | `/guides/` | 全部 12 篇专题页 |
| A. Clash / Mihomo 配置 | Clash 配置检查、Clash YAML 配置验证、Mihomo 配置检查、Mihomo YAML 语法错误、Clash 配置文件检测 | 解决 YAML 语法报错与配置验证 | `/guides/clash-mihomo-yaml-validator-guide/` | `#/validator`、`#/troubleshoot` |
| A. Clash / Mihomo 配置 | Clash Verge Rev 配置、Clash 配置导入教程、Clash Verge Rev 使用教程 | 安装导入订阅与覆写规则 | `/guides/clash-verge-rev-setup-guide/` | `#/clients`、`#/validator` |
| A. Clash / Mihomo 配置 | Mihomo 使用教程、YAML 配置文件结构、Clash 规则配置教程 | 理解 Mihomo 配置区块结构 | `/guides/mihomo-config-structure-guide/` | `#/validator`、`#/clients` |
| B. 网络故障排查 | 代理连接失败、Clash 节点无法连接、代理连接超时、网络连接超时原因 | 排查全部/局部节点超时 | `/guides/proxy-connection-timeout-troubleshooting/` | `#/troubleshoot`、`#/validator` |
| B. 网络故障排查 | DNS 解析异常、DNS 工作原理、Fake-IP 冲突 | 修复域名无法解析与 198.18.x.x 冲突 | `/guides/dns-resolution-and-fakeip-guide/` | `#/troubleshoot`、`#/validator` |
| B. 网络故障排查 | 系统代理与 TUN 区别、TUN 模式无法连接、系统代理异常 | 选型系统代理/TUN 及排除路由冲突 | `/guides/tun-mode-vs-system-proxy-guide/` | `#/troubleshoot`、`#/validator` |
| B. 网络故障排查 | 代理端口是什么、代理端口被占用 | 理解 mixed-port 与排查三平台端口占用 | `/guides/proxy-port-occupied-and-conflict-guide/` | `#/troubleshoot`、`#/validator` |
| B. 网络故障排查 | 网络延迟与丢包排查、TCP 与 UDP 区别 | 排查晚高峰卡顿与协议限速 | `/guides/network-latency-packet-loss-guide/` | `#/troubleshoot`、`#/validator` |
| C. 客户端知识 | Windows 代理设置、macOS 代理设置、Linux 网络诊断 | 获取分平台代理与只读诊断命令 | `/guides/windows-macos-linux-proxy-guide/` | `#/troubleshoot`、`#/clients` |
| C. 客户端知识 | iOS 代理客户端知识、Android 代理客户端知识 | 排查手机端 OOM 闪退与锁屏断流 | `/guides/ios-android-proxy-clients-guide/` | `#/clients`、`#/troubleshoot` |
| D. 网络技术知识 | 代理规则与分流原理、Clash 规则配置教程 | 理解自上而下分流与 MATCH 兜底 | `/guides/proxy-rules-and-routing-guide/` | `#/validator`、`#/troubleshoot` |
| A. Clash / Mihomo 配置 | Proxy Groups 配置、Clash 策略组配置、url-test interval、fallback 故障转移 | 编写策略组与健康检查参数 | `/guides/clash-proxy-groups-guide/` | `#/validator`、`#/troubleshoot` |
| D. 网络技术知识 | 代理协议、VLESS Reality、Hysteria2 与 TCP 区别、客户端协议兼容 | 理解常见协议原理与内核兼容性 | `/guides/proxy-protocols-comparison-guide/` | `#/clients`、`#/troubleshoot` |
| D. 网络技术知识 | 代理配置隐私保护、YAML 本地解析 | 了解零上传隐私机制与配置安全基线 | `/guides/privacy-and-local-security-guide/` | `#/validator`、`#/privacy` |
