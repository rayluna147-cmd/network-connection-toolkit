import { escapeHtml } from '../components/dom';
import { projectMeta } from '../data/site';

export function renderFaqPage(container: HTMLElement): void {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">常见问题（FAQ）与反馈入口</h1>
      <p class="page-subtitle">
        关于工具原理、配置兼容性、隐私安全以及如何在 GitHub 上参与反馈与贡献的说明。
      </p>
    </div>

    <section class="doc-surface" style="margin-bottom:20px;">
      <h2>常见问题</h2>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <article class="doc-card">
          <h3 style="font-size:0.98rem;margin-bottom:6px;">1. YAML 配置检查工具会上传我的配置文件或订阅链接吗？</h3>
          <p style="margin:0;font-size:0.9rem;">
            不会。所有 YAML 解析与结构校验均通过前端 JavaScript 在你的浏览器本地内存中执行，不依赖后端接口、不写入服务器日志、不保存至远程数据库。刷新或关闭标签页后输入内容即清除。
          </p>
        </article>

        <article class="doc-card">
          <h3 style="font-size:0.98rem;margin-bottom:6px;">2. 检查通过是否意味着所有 Clash / Mihomo 客户端都能直接导入运行？</h3>
          <p style="margin:0;font-size:0.9rem;">
            不一定。本工具检查 YAML 语法及 Clash / Mihomo 常见核心字段结构，但不同客户端（如 Clash Verge Rev、Mihomo、Stash、旧版内核）支持的新协议与实验性字段存在版本差异。导入后仍请以客户端实际日志为准。
          </p>
        </article>

        <article class="doc-card">
          <h3 style="font-size:0.98rem;margin-bottom:6px;">3. 为什么网络故障排查向导不直接“一键测速”？</h3>
          <p style="margin:0;font-size:0.9rem;">
            浏览器沙箱出于安全限制无法直接探测底层代理端口、系统路由表、TUN 虚拟网卡或真实 ICMP 丢包。我们拒绝生成伪造的延迟/测速动画，而是提供可核验的结构化排查流程与本机终端命令。
          </p>
        </article>

        <article class="doc-card">
          <h3 style="font-size:0.98rem;margin-bottom:6px;">4. 本项目与“品牌服务”页面展示的服务是什么关系？</h3>
          <p style="margin:0;font-size:0.9rem;">
            本项目是免费开放的本地网络连接诊断工具箱，同时在独立的“品牌服务”页面集中展示维护团队自有网络服务品牌的官方信息，不伪装成中立评测机构，也不提供多品牌排行榜。
          </p>
        </article>
      </div>
    </section>

    <section class="panel">
      <div class="panel-header">
        <h2 class="panel-title">联系与问题反馈（GitHub）</h2>
        <span class="badge">开源协作</span>
      </div>
      <p style="margin:0 0 12px;color:var(--text-secondary);font-size:0.9rem;">
        如果你发现 YAML 校验误报、希望补充新的故障排查案例或更新客户端官方链接，欢迎在 GitHub 仓库提交 Issue 或 Pull Request。
      </p>
      <div class="callout callout-warn" style="margin-bottom:14px;">
        <strong>提交反馈前请务必脱敏：</strong>切勿在 GitHub Issue、Discussion 或 PR 中公开你的真实机场订阅链接、节点域名、密码、UUID 或私人邮箱。
      </div>
      <ul style="margin:0;padding-left:18px;font-size:0.9rem;color:var(--text-secondary);">
        <li>Bug 反馈与规则改进：在仓库 <code class="inline-code">Issues</code> 中选择对应的 Bug Report 模板。</li>
        <li>功能建议与资料补充：在仓库 <code class="inline-code">Issues</code> 中选择 Feature Request 或 Client Doc 模板。</li>
        <li>安全漏洞报告：请参阅仓库根目录的 <code class="inline-code">SECURITY.md</code>。</li>
        <li>
          GitHub 仓库地址：<a href="${escapeHtml(projectMeta.repoUrlPlaceholder)}" target="_blank" rel="noopener noreferrer">${escapeHtml(projectMeta.repoUrlPlaceholder)} ↗</a>
        </li>
      </ul>
    </section>
  `;
}
