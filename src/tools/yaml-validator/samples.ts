export const BASIC_VALID_SAMPLE = `# Clash / Mihomo 基础配置示例（仅用于格式学习与本地校验）
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
ipv6: false

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - 223.5.5.5
    - 119.29.29.29

tun:
  enable: false
  stack: mixed
  auto-route: true
  auto-detect-interface: true

proxies:
  - name: "Example-Node-01"
    type: trojan
    server: example.invalid
    port: 443
    password: "CHANGE_ME_PASSWORD"
    sni: example.invalid

  - name: "Example-Node-02"
    type: ss
    server: 203.0.113.10
    port: 8388
    cipher: aes-256-gcm
    password: "CHANGE_ME_PASSWORD"

proxy-groups:
  - name: "PROXY"
    type: select
    proxies:
      - "AUTO"
      - "Example-Node-01"
      - "Example-Node-02"
      - DIRECT

  - name: "AUTO"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 300
    proxies:
      - "Example-Node-01"
      - "Example-Node-02"

rules:
  - DOMAIN-SUFFIX,local,DIRECT
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - GEOIP,CN,DIRECT
  - MATCH,PROXY
`;

export const COMMON_ISSUES_SAMPLE = `# 包含常见结构与字段问题的示例（用于演示诊断提示）
mixed-port: 70000
allow-lan: true
mode: auto
external-controller: 0.0.0.0:9090

dns:
  enable: true
  enhanced-mode: unknown-mode
  nameserver: []

proxies:
  - name: "Node-A"
    type: vless
    server: example.invalid
    port: 443
  - name: "Node-A"
    type: ss
    server: ""
    port: 8388

proxy-groups:
  - name: "PROXY"
    type: select
    proxies:
      - "Node-A"
      - "Missing-Node"
  - name: "AUTO"
    type: url-test
    proxies:
      - "Node-A"

rules:
  - MATCH,PROXY
  - DOMAIN-SUFFIX,example.com,UNDEFINED_GROUP
`;
