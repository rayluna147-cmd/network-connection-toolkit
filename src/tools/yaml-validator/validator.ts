import yaml from 'js-yaml';

export type DiagnosticSeverity = 'error' | 'warning' | 'info';

export interface DiagnosticIssue {
  severity: DiagnosticSeverity;
  code: string;
  location: string;
  message: string;
  suggestion: string;
}

export interface ValidationSummary {
  lineCount: number;
  proxyCount: number;
  groupCount: number;
  ruleCount: number;
  errorCount: number;
  warningCount: number;
  infoCount: number;
}

export interface ValidationResult {
  validSyntax: boolean;
  issues: DiagnosticIssue[];
  summary: ValidationSummary;
}

const VALID_MODES = new Set(['rule', 'global', 'direct', 'script']);
const VALID_LOG_LEVELS = new Set(['silent', 'error', 'warning', 'info', 'debug']);
const VALID_DNS_MODES = new Set(['fake-ip', 'redir-host', 'normal']);
const VALID_TUN_STACKS = new Set(['system', 'gvisor', 'mixed']);
const VALID_GROUP_TYPES = new Set([
  'select',
  'url-test',
  'fallback',
  'load-balance',
  'relay',
]);
const KNOWN_PROXY_TYPES = new Set([
  'ss',
  'ssr',
  'vmess',
  'vless',
  'trojan',
  'hysteria',
  'hysteria2',
  'tuic',
  'wireguard',
  'socks5',
  'http',
  'snell',
  'anytls',
  'ssh',
  'direct',
  'reject',
]);
const BUILTIN_TARGETS = new Set(['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS', 'COMPATIBLE']);
const KNOWN_RULE_TYPES = new Set([
  'DOMAIN',
  'DOMAIN-SUFFIX',
  'DOMAIN-KEYWORD',
  'DOMAIN-REGEX',
  'GEOSITE',
  'IP-CIDR',
  'IP-CIDR6',
  'IP-SUFFIX',
  'IP-ASN',
  'GEOIP',
  'SRC-GEOIP',
  'SRC-IP-CIDR',
  'SRC-PORT',
  'DST-PORT',
  'IN-PORT',
  'IN-TYPE',
  'IN-USER',
  'IN-NAME',
  'PROCESS-NAME',
  'PROCESS-PATH',
  'PROCESS-NAME-REGEX',
  'PROCESS-PATH-REGEX',
  'UID',
  'NETWORK',
  'DSCP',
  'RULE-SET',
  'AND',
  'OR',
  'NOT',
  'SUB-RULE',
  'MATCH',
]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function findKeyLine(lines: string[], key: string): number | null {
  const pattern = new RegExp(`^\\s*${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`);
  for (let i = 0; i < lines.length; i += 1) {
    if (pattern.test(lines[i])) {
      return i + 1;
    }
  }
  return null;
}

function validatePort(
  value: unknown,
  fieldName: string,
  lines: string[],
  issues: DiagnosticIssue[],
): void {
  if (value === undefined) return;
  const line = findKeyLine(lines, fieldName);
  const loc = line ? `第 ${line} 行 (${fieldName})` : fieldName;
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1 || value > 65535) {
    issues.push({
      severity: 'error',
      code: 'INVALID_PORT',
      location: loc,
      message: `${fieldName} 端口值无效：${String(value)}。`,
      suggestion: '请填写 1 至 65535 之间的整数端口号（常见如 7890 或 7897）。',
    });
  }
}

export function validateClashYaml(rawText: string): ValidationResult {
  const trimmed = rawText.trim();
  const lines = rawText.split(/\r?\n/);

  const emptySummary: ValidationSummary = {
    lineCount: trimmed ? lines.length : 0,
    proxyCount: 0,
    groupCount: 0,
    ruleCount: 0,
    errorCount: 0,
    warningCount: 0,
    infoCount: 0,
  };

  if (!trimmed) {
    return {
      validSyntax: false,
      issues: [
        {
          severity: 'info',
          code: 'EMPTY_INPUT',
          location: '输入区',
          message: '尚未输入 YAML 配置内容。',
          suggestion: '粘贴本地 Clash / Mihomo YAML 配置，或点击上方“载入基础示例”体验检查功能。',
        },
      ],
      summary: { ...emptySummary, infoCount: 1 },
    };
  }

  const issues: DiagnosticIssue[] = [];

  // Check for tab indentation before parsing (common YAML mistake)
  lines.forEach((line, index) => {
    if (/^\t+/.test(line)) {
      issues.push({
        severity: 'error',
        code: 'TAB_INDENTATION',
        location: `第 ${index + 1} 行`,
        message: '检测到 Tab 制表符缩进，YAML 规范不允许使用 Tab 作为缩进。',
        suggestion: '请将该行开头的 Tab 替换为 2 个或 4 个半角空格。',
      });
    }
  });

  let parsed: unknown;
  try {
    parsed = yaml.load(rawText, { schema: yaml.JSON_SCHEMA });
  } catch (err) {
    const yamlErr = err as yaml.YAMLException;
    const lineNum = yamlErr.mark ? yamlErr.mark.line + 1 : null;
    const colNum = yamlErr.mark ? yamlErr.mark.column + 1 : null;
    const location =
      lineNum !== null && colNum !== null ? `第 ${lineNum} 行，第 ${colNum} 列` : 'YAML 语法解析';

    issues.unshift({
      severity: 'error',
      code: 'YAML_SYNTAX_ERROR',
      location,
      message: `YAML 语法错误：${yamlErr.reason || yamlErr.message}`,
      suggestion:
        '请重点检查该行及上一行的冒号后是否缺少空格、缩进层级是否对齐、以及含特殊字符的值是否用引号包裹。',
    });

    return {
      validSyntax: false,
      issues,
      summary: {
        ...emptySummary,
        errorCount: issues.filter((i) => i.severity === 'error').length,
        warningCount: issues.filter((i) => i.severity === 'warning').length,
        infoCount: issues.filter((i) => i.severity === 'info').length,
      },
    };
  }

  if (!isPlainObject(parsed)) {
    issues.push({
      severity: 'error',
      code: 'ROOT_NOT_OBJECT',
      location: '顶层结构',
      message: 'YAML 顶层必须为键值对映射（Mapping），当前解析结果不是对象。',
      suggestion: '请确认粘贴的是完整的 Clash / Mihomo YAML 配置文件，而非纯文本订阅链接或 Base64 节点串。',
    });
    return {
      validSyntax: true,
      issues,
      summary: {
        ...emptySummary,
        errorCount: issues.filter((i) => i.severity === 'error').length,
      },
    };
  }

  // 1. Ports & Core Fields
  validatePort(parsed['mixed-port'], 'mixed-port', lines, issues);
  validatePort(parsed['port'], 'port', lines, issues);
  validatePort(parsed['socks-port'], 'socks-port', lines, issues);
  validatePort(parsed['redir-port'], 'redir-port', lines, issues);
  validatePort(parsed['tproxy-port'], 'tproxy-port', lines, issues);

  if (
    parsed['mixed-port'] === undefined &&
    parsed['port'] === undefined &&
    parsed['socks-port'] === undefined
  ) {
    issues.push({
      severity: 'warning',
      code: 'NO_LISTEN_PORT',
      location: '顶层端口配置',
      message: '未配置 mixed-port、port 或 socks-port。',
      suggestion: '桌面端通常建议配置 mixed-port: 7890（若仅由 GUI 客户端自动接管或纯 TUN 模式可忽略）。',
    });
  }

  if (parsed['mode'] !== undefined) {
    const modeVal = String(parsed['mode']).toLowerCase();
    if (!VALID_MODES.has(modeVal)) {
      const line = findKeyLine(lines, 'mode');
      issues.push({
        severity: 'error',
        code: 'INVALID_MODE',
        location: line ? `第 ${line} 行 (mode)` : 'mode',
        message: `运行模式 mode 值 "${String(parsed['mode'])}" 不在标准取值范围内。`,
        suggestion: '合法值通常为 rule、global 或 direct（部分旧内核支持 script）。',
      });
    }
  }

  if (parsed['log-level'] !== undefined) {
    const logVal = String(parsed['log-level']).toLowerCase();
    if (!VALID_LOG_LEVELS.has(logVal)) {
      const line = findKeyLine(lines, 'log-level');
      issues.push({
        severity: 'warning',
        code: 'INVALID_LOG_LEVEL',
        location: line ? `第 ${line} 行 (log-level)` : 'log-level',
        message: `日志级别 log-level 值 "${String(parsed['log-level'])}" 不常见。`,
        suggestion: '建议使用 silent、error、warning、info 或 debug。',
      });
    }
  }

  // Security hygiene checks
  if (typeof parsed['external-controller'] === 'string') {
    const ctrl = parsed['external-controller'].trim();
    const hasSecret = typeof parsed['secret'] === 'string' && parsed['secret'].trim().length > 0;
    if ((ctrl.startsWith('0.0.0.0:') || ctrl.startsWith(':')) && !hasSecret) {
      const line = findKeyLine(lines, 'external-controller');
      issues.push({
        severity: 'warning',
        code: 'EXPOSED_CONTROLLER',
        location: line ? `第 ${line} 行 (external-controller)` : 'external-controller',
        message: 'external-controller 监听在所有网卡（0.0.0.0）但未设置 secret 鉴权密钥。',
        suggestion: '建议改为 127.0.0.1:9090，或同时配置强随机 secret 以防未授权访问。',
      });
    }
  }

  if (parsed['allow-lan'] === true && parsed['authentication'] === undefined) {
    const line = findKeyLine(lines, 'allow-lan');
    issues.push({
      severity: 'info',
      code: 'ALLOW_LAN_NO_AUTH',
      location: line ? `第 ${line} 行 (allow-lan)` : 'allow-lan',
      message: '已开启 allow-lan: true 且未配置 authentication。',
      suggestion: '如处于公共 Wi-Fi 或不可信局域网，建议关闭 allow-lan 或启用用户名/密码认证。',
    });
  }

  // 2. DNS section
  if (parsed['dns'] !== undefined) {
    const dnsLine = findKeyLine(lines, 'dns');
    if (!isPlainObject(parsed['dns'])) {
      issues.push({
        severity: 'error',
        code: 'INVALID_DNS_SECTION',
        location: dnsLine ? `第 ${dnsLine} 行 (dns)` : 'dns',
        message: 'dns 字段必须是一个对象结构。',
        suggestion: '请检查 dns 下的子项是否正确缩进为键值对。',
      });
    } else {
      const dns = parsed['dns'];
      if (dns['enhanced-mode'] !== undefined) {
        const em = String(dns['enhanced-mode']);
        if (!VALID_DNS_MODES.has(em)) {
          issues.push({
            severity: 'error',
            code: 'INVALID_DNS_MODE',
            location: 'dns.enhanced-mode',
            message: `dns.enhanced-mode 值 "${em}" 无效。`,
            suggestion: '常见有效值为 fake-ip 或 redir-host（Mihomo 亦支持 normal）。',
          });
        }
      }
      if (dns['enable'] === true) {
        if (!Array.isArray(dns['nameserver']) || dns['nameserver'].length === 0) {
          issues.push({
            severity: 'warning',
            code: 'EMPTY_DNS_NAMESERVER',
            location: 'dns.nameserver',
            message: '已启用 dns.enable: true，但 dns.nameserver 为空或不是列表。',
            suggestion: '请至少配置 1~2 个可靠的上游 DNS（如 223.5.5.5、119.29.29.29 或 DoH 地址）。',
          });
        }
      }
    }
  }

  // 3. TUN section
  if (parsed['tun'] !== undefined) {
    if (!isPlainObject(parsed['tun'])) {
      issues.push({
        severity: 'error',
        code: 'INVALID_TUN_SECTION',
        location: 'tun',
        message: 'tun 字段必须是一个对象结构。',
        suggestion: '请检查 tun 下的 enable、stack 等字段缩进是否正确。',
      });
    } else {
      const tun = parsed['tun'];
      if (tun['stack'] !== undefined && !VALID_TUN_STACKS.has(String(tun['stack']).toLowerCase())) {
        issues.push({
          severity: 'warning',
          code: 'UNKNOWN_TUN_STACK',
          location: 'tun.stack',
          message: `tun.stack 值 "${String(tun['stack'])}" 不是常见栈类型。`,
          suggestion: 'Mihomo / Clash 常见取值为 system、gvisor 或 mixed。',
        });
      }
    }
  }

  // 4. Proxies
  const proxyNames = new Set<string>();
  const hasProxyProviders =
    isPlainObject(parsed['proxy-providers']) &&
    Object.keys(parsed['proxy-providers']).length > 0;
  let proxyCount = 0;

  if (parsed['proxies'] !== undefined) {
    if (!Array.isArray(parsed['proxies'])) {
      issues.push({
        severity: 'error',
        code: 'PROXIES_NOT_ARRAY',
        location: 'proxies',
        message: 'proxies 必须是数组列表。',
        suggestion: '请使用 YAML 列表语法（每条节点前加 "- "）。',
      });
    } else {
      proxyCount = parsed['proxies'].length;
      parsed['proxies'].forEach((item, idx) => {
        const loc = `proxies[${idx}]`;
        if (!isPlainObject(item)) {
          issues.push({
            severity: 'error',
            code: 'PROXY_ITEM_INVALID',
            location: loc,
            message: '节点条目格式无效，必须为对象。',
            suggestion: '每个节点至少应包含 name、type、server 和 port 字段。',
          });
          return;
        }
        const name = typeof item['name'] === 'string' ? item['name'].trim() : '';
        const type = typeof item['type'] === 'string' ? item['type'].trim().toLowerCase() : '';
        const server = typeof item['server'] === 'string' ? item['server'].trim() : '';
        const port = item['port'];

        if (!name) {
          issues.push({
            severity: 'error',
            code: 'PROXY_MISSING_NAME',
            location: loc,
            message: '节点缺少非空的 name 字段。',
            suggestion: '请为该节点指定唯一名称。',
          });
        } else if (proxyNames.has(name)) {
          issues.push({
            severity: 'error',
            code: 'DUPLICATE_PROXY_NAME',
            location: `${loc} (${name})`,
            message: `检测到重复的节点名称 "${name}"。`,
            suggestion: 'Clash / Mihomo 要求节点名称唯一，重复名称会导致导入失败或被覆盖。',
          });
        } else {
          proxyNames.add(name);
        }

        if (!type) {
          issues.push({
            severity: 'error',
            code: 'PROXY_MISSING_TYPE',
            location: `${loc}${name ? ` (${name})` : ''}`,
            message: '节点缺少协议类型 type 字段。',
            suggestion: '请填写节点协议类型，例如 ss、vmess、vless、trojan、hysteria2 等。',
          });
        } else if (!KNOWN_PROXY_TYPES.has(type)) {
          issues.push({
            severity: 'warning',
            code: 'UNKNOWN_PROXY_TYPE',
            location: `${loc}${name ? ` (${name})` : ''}`,
            message: `节点协议类型 "${type}" 不在常见协议列表中。`,
            suggestion: '请核对协议拼写是否正确，并确认目标客户端内核支持该协议。',
          });
        }

        if (type !== 'direct' && type !== 'reject') {
          if (!server) {
            issues.push({
              severity: 'error',
              code: 'PROXY_MISSING_SERVER',
              location: `${loc}${name ? ` (${name})` : ''}`,
              message: '节点缺少有效的 server 地址。',
              suggestion: '请填写节点域名或 IP 地址。',
            });
          }
          if (typeof port !== 'number' || !Number.isInteger(port) || port < 1 || port > 65535) {
            issues.push({
              severity: 'error',
              code: 'PROXY_INVALID_PORT',
              location: `${loc}${name ? ` (${name})` : ''}`,
              message: `节点端口无效：${String(port)}。`,
              suggestion: '请填写 1 至 65535 之间的整数端口。',
            });
          }
        }
      });
    }
  } else if (!hasProxyProviders) {
    issues.push({
      severity: 'warning',
      code: 'NO_PROXIES',
      location: 'proxies / proxy-providers',
      message: '未检测到 proxies 节点列表，也未配置 proxy-providers。',
      suggestion: '若这是完整配置文件，请添加 proxies 或 proxy-providers；若仅为覆写片段则可忽略。',
    });
  }

  // 5. Proxy Groups
  const groupNames = new Set<string>();
  let groupCount = 0;

  if (parsed['proxy-groups'] !== undefined) {
    if (!Array.isArray(parsed['proxy-groups'])) {
      issues.push({
        severity: 'error',
        code: 'GROUPS_NOT_ARRAY',
        location: 'proxy-groups',
        message: 'proxy-groups 必须是数组列表。',
        suggestion: '请检查 proxy-groups 缩进与列表语法。',
      });
    } else {
      groupCount = parsed['proxy-groups'].length;
      // First pass: collect group names
      parsed['proxy-groups'].forEach((group, idx) => {
        if (isPlainObject(group) && typeof group['name'] === 'string' && group['name'].trim()) {
          const gName = group['name'].trim();
          if (groupNames.has(gName)) {
            issues.push({
              severity: 'error',
              code: 'DUPLICATE_GROUP_NAME',
              location: `proxy-groups[${idx}] (${gName})`,
              message: `策略组名称 "${gName}" 重复。`,
              suggestion: '请确保每个 proxy-group 的 name 唯一。',
            });
          }
          groupNames.add(gName);
        }
      });

      // Second pass: validate group fields and references
      parsed['proxy-groups'].forEach((group, idx) => {
        const loc = `proxy-groups[${idx}]`;
        if (!isPlainObject(group)) {
          issues.push({
            severity: 'error',
            code: 'GROUP_ITEM_INVALID',
            location: loc,
            message: '策略组条目必须为对象。',
            suggestion: '每个策略组应包含 name、type 和 proxies（或 use）。',
          });
          return;
        }
        const gName = typeof group['name'] === 'string' ? group['name'].trim() : '';
        const gType = typeof group['type'] === 'string' ? group['type'].trim() : '';

        if (!gName) {
          issues.push({
            severity: 'error',
            code: 'GROUP_MISSING_NAME',
            location: loc,
            message: '策略组缺少 name 字段。',
            suggestion: '请为该策略组添加唯一名称。',
          });
        }

        if (!gType || !VALID_GROUP_TYPES.has(gType)) {
          issues.push({
            severity: 'error',
            code: 'GROUP_INVALID_TYPE',
            location: `${loc}${gName ? ` (${gName})` : ''}`,
            message: `策略组类型 "${gType || '空'}" 无效。`,
            suggestion: '常见有效类型为 select、url-test、fallback、load-balance 或 relay。',
          });
        }

        if ((gType === 'url-test' || gType === 'fallback') && (!group['url'] || !group['interval'])) {
          issues.push({
            severity: 'warning',
            code: 'GROUP_MISSING_HEALTHCHECK',
            location: `${loc}${gName ? ` (${gName})` : ''}`,
            message: `${gType} 策略组建议显式配置 url 和 interval。`,
            suggestion: '例如 url: "https://www.gstatic.com/generate_204" 与 interval: 300。',
          });
        }

        const hasInlineProxies = Array.isArray(group['proxies']) && group['proxies'].length > 0;
        const hasUse = Array.isArray(group['use']) && group['use'].length > 0;
        const hasIncludeAll = group['include-all'] === true || group['include-all-proxies'] === true;

        if (!hasInlineProxies && !hasUse && !hasIncludeAll) {
          issues.push({
            severity: 'error',
            code: 'GROUP_EMPTY_MEMBERS',
            location: `${loc}${gName ? ` (${gName})` : ''}`,
            message: '策略组未包含任何 proxies、use 或 include-all 引用。',
            suggestion: '请至少指定一个有效节点、其他策略组、DIRECT/REJECT 或 proxy-provider。',
          });
        }

        if (Array.isArray(group['proxies']) && !hasProxyProviders) {
          group['proxies'].forEach((ref) => {
            const refName = String(ref);
            if (
              !proxyNames.has(refName) &&
              !groupNames.has(refName) &&
              !BUILTIN_TARGETS.has(refName)
            ) {
              issues.push({
                severity: 'error',
                code: 'GROUP_BROKEN_REFERENCE',
                location: `${loc}${gName ? ` (${gName})` : ''}`,
                message: `策略组引用了未定义的节点或策略组："${refName}"。`,
                suggestion: '请核对名称拼写（区分大小写与空格），或确认该节点已在 proxies 中定义。',
              });
            }
          });
        }
      });
    }
  }

  // 6. Rules
  let ruleCount = 0;
  if (parsed['rules'] !== undefined) {
    if (!Array.isArray(parsed['rules'])) {
      issues.push({
        severity: 'error',
        code: 'RULES_NOT_ARRAY',
        location: 'rules',
        message: 'rules 必须是字符串数组。',
        suggestion: '每条规则应以 "- " 开头，格式如 "- DOMAIN-SUFFIX,example.com,PROXY"。',
      });
    } else {
      ruleCount = parsed['rules'].length;
      const rules = parsed['rules'];
      let matchIndex = -1;

      rules.forEach((rawRule, idx) => {
        const loc = `rules[${idx}]`;
        if (typeof rawRule !== 'string' || !rawRule.trim()) {
          issues.push({
            severity: 'error',
            code: 'RULE_NOT_STRING',
            location: loc,
            message: '规则条目必须为非空字符串。',
            suggestion: '请检查该规则是否缺失引号或误写为对象。',
          });
          return;
        }

        const parts = rawRule.split(',').map((p) => p.trim());
        const ruleType = parts[0].toUpperCase();

        if (!KNOWN_RULE_TYPES.has(ruleType)) {
          issues.push({
            severity: 'warning',
            code: 'UNKNOWN_RULE_TYPE',
            location: loc,
            message: `规则类型 "${parts[0]}" 不在常见标准规则类型中。`,
            suggestion: '常见类型包括 DOMAIN、DOMAIN-SUFFIX、DOMAIN-KEYWORD、IP-CIDR、GEOIP、RULE-SET、MATCH 等。',
          });
        }

        if (ruleType === 'MATCH') {
          if (matchIndex === -1) matchIndex = idx;
          if (parts.length < 2 || !parts[1]) {
            issues.push({
              severity: 'error',
              code: 'MATCH_MISSING_TARGET',
              location: loc,
              message: 'MATCH 规则缺少目标策略。',
              suggestion: '正确格式示例：MATCH,PROXY 或 MATCH,DIRECT。',
            });
          } else {
            const target = parts[1];
            if (
              groupCount > 0 &&
              !groupNames.has(target) &&
              !proxyNames.has(target) &&
              !BUILTIN_TARGETS.has(target)
            ) {
              issues.push({
                severity: 'error',
                code: 'RULE_UNKNOWN_TARGET',
                location: loc,
                message: `MATCH 规则目标 "${target}" 未在 proxy-groups 或 proxies 中定义。`,
                suggestion: '请将目标改为已定义的策略组名、节点名，或 DIRECT / REJECT。',
              });
            }
          }
        } else if (parts.length < 3 && !['AND', 'OR', 'NOT'].includes(ruleType)) {
          issues.push({
            severity: 'error',
            code: 'RULE_FORMAT_ERROR',
            location: loc,
            message: `规则 "${rawRule}" 字段数不足，标准格式通常为 TYPE,PAYLOAD,TARGET。`,
            suggestion: '请确认逗号分隔符为英文半角逗号且包含匹配内容与目标策略。',
          });
        } else if (parts.length >= 3 && !['AND', 'OR', 'NOT'].includes(ruleType)) {
          const target = parts[2];
          if (
            groupCount > 0 &&
            !groupNames.has(target) &&
            !proxyNames.has(target) &&
            !BUILTIN_TARGETS.has(target)
          ) {
            issues.push({
              severity: 'error',
              code: 'RULE_UNKNOWN_TARGET',
              location: loc,
              message: `规则目标 "${target}" 未在 proxy-groups 或 proxies 中定义。`,
              suggestion: '请核对策略组名称是否一致（含大小写与表情符号）。',
            });
          }
        }
      });

      if (matchIndex !== -1 && matchIndex < rules.length - 1) {
        issues.push({
          severity: 'warning',
          code: 'MATCH_NOT_LAST',
          location: `rules[${matchIndex}]`,
          message: `MATCH 兜底规则出现在第 ${matchIndex + 1} 条，其后仍有 ${rules.length - 1 - matchIndex} 条规则。`,
          suggestion: 'MATCH 规则会匹配所有剩余流量，应放在 rules 列表的最后一行，否则后续规则不会生效。',
        });
      }
    }
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const infoCount = issues.filter((i) => i.severity === 'info').length;

  return {
    validSyntax: true,
    issues,
    summary: {
      lineCount: lines.length,
      proxyCount,
      groupCount,
      ruleCount,
      errorCount,
      warningCount,
      infoCount,
    },
  };
}

export function formatReportAsText(result: ValidationResult): string {
  const header = [
    '=== Network Connection Toolkit · Clash/Mihomo YAML 检查报告 ===',
    `语法状态: ${result.validSyntax ? '通过' : '存在语法错误'}`,
    `统计: ${result.summary.lineCount} 行 | 节点 ${result.summary.proxyCount} | 策略组 ${result.summary.groupCount} | 规则 ${result.summary.ruleCount}`,
    `结果: ${result.summary.errorCount} 个错误, ${result.summary.warningCount} 个警告, ${result.summary.infoCount} 条提示`,
    '说明: 语法与结构检查在浏览器本地完成，不代表一定兼容所有客户端版本。',
    '',
  ];

  if (result.issues.length === 0) {
    header.push('[PASS] 未发现常见 YAML 语法或基础结构错误。');
    return header.join('\n');
  }

  const body = result.issues.map((item, idx) => {
    const level = item.severity.toUpperCase();
    return `${idx + 1}. [${level}] ${item.location} (${item.code})\n   问题: ${item.message}\n   建议: ${item.suggestion}`;
  });

  return [...header, ...body].join('\n');
}
