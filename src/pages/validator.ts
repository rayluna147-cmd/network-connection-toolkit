import { copyToClipboard, escapeHtml, showToast } from '../components/dom';
import { BASIC_VALID_SAMPLE, COMMON_ISSUES_SAMPLE } from '../tools/yaml-validator/samples';
import {
  formatReportAsText,
  validateClashYaml,
  type ValidationResult,
} from '../tools/yaml-validator/validator';

let draftYaml = BASIC_VALID_SAMPLE;

export function renderValidatorPage(container: HTMLElement): void {
  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Clash / Mihomo YAML 配置检查器</h1>
      <p class="page-subtitle">
        在浏览器本地检查 YAML 语法缩进、常见核心字段、端口范围、DNS/TUN 配置及节点/策略组引用关系。
      </p>
    </div>

    <div class="callout callout-warn" style="margin-bottom:18px;">
      <strong>重要说明：</strong>
      1) 本工具仅适用于 <strong>Clash YAML / Mihomo YAML</strong> 配置文件，<strong>不适用于 sing-box JSON</strong>（sing-box 请使用 <code class="inline-code">sing-box check -c config.json</code> 校验）；
      2) <strong>语法检查通过不等于配置一定兼容当前客户端内核</strong>，不同客户端版本对新协议与实验性字段的支持仍有差异；
      3) <strong>所有检查均在你的浏览器本地完成</strong>，不会向任何服务器发送或保存你的配置文件内容。
    </div>

    <div class="workbench-split">
      <section class="panel">
        <div class="panel-header">
          <h2 class="panel-title">YAML 配置输入</h2>
          <div class="tag-list">
            <button type="button" class="btn btn-sm" id="btn-load-valid">载入基础示例</button>
            <button type="button" class="btn btn-sm" id="btn-load-issues">载入错误示例</button>
            <button type="button" class="btn btn-sm" id="btn-clear-yaml">一键清空</button>
          </div>
        </div>
        <label for="yaml-editor" style="display:block;margin-bottom:8px;font-size:0.84rem;color:var(--text-secondary);">
          请粘贴 Clash / Mihomo YAML 配置（建议先移除真实密码或订阅 Token）：
        </label>
        <textarea
          id="yaml-editor"
          class="code-input"
          spellcheck="false"
          autocomplete="off"
          placeholder="在此粘贴 YAML 配置内容..."
        ></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:12px;">
          <span style="font-size:0.82rem;color:var(--text-muted);" id="yaml-meta">纯本地内存处理 · 刷新页面即清除</span>
          <div class="tag-list">
            <button type="button" class="btn btn-primary btn-sm" id="btn-run-check">执行检查</button>
            <button type="button" class="btn btn-sm" id="btn-copy-report">复制检查结果</button>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2 class="panel-title">诊断结果</h2>
          <span id="validator-status-badge" class="badge">等待检查</span>
        </div>
        <div id="validator-stats" class="stats-grid"></div>
        <div id="validator-issues" class="issue-list"></div>
      </section>
    </div>
  `;

  const editor = container.querySelector<HTMLTextAreaElement>('#yaml-editor');
  const statusBadge = container.querySelector<HTMLElement>('#validator-status-badge');
  const statsEl = container.querySelector<HTMLElement>('#validator-stats');
  const issuesEl = container.querySelector<HTMLElement>('#validator-issues');
  const btnLoadValid = container.querySelector<HTMLButtonElement>('#btn-load-valid');
  const btnLoadIssues = container.querySelector<HTMLButtonElement>('#btn-load-issues');
  const btnClear = container.querySelector<HTMLButtonElement>('#btn-clear-yaml');
  const btnRun = container.querySelector<HTMLButtonElement>('#btn-run-check');
  const btnCopy = container.querySelector<HTMLButtonElement>('#btn-copy-report');

  if (!editor || !statusBadge || !statsEl || !issuesEl) return;

  let lastResult: ValidationResult = validateClashYaml(draftYaml);

  const renderResult = (result: ValidationResult): void => {
    lastResult = result;
    const { summary } = result;

    if (!result.validSyntax && summary.lineCount === 0) {
      statusBadge.className = 'badge';
      statusBadge.textContent = '空输入';
    } else if (!result.validSyntax || summary.errorCount > 0) {
      statusBadge.className = 'badge badge-error';
      statusBadge.textContent = `发现 ${summary.errorCount} 个错误`;
    } else if (summary.warningCount > 0) {
      statusBadge.className = 'badge badge-warn';
      statusBadge.textContent = `语法通过 · ${summary.warningCount} 个警告`;
    } else {
      statusBadge.className = 'badge badge-pass';
      statusBadge.textContent = '基础检查通过';
    }

    statsEl.innerHTML = `
      <div class="stat-box"><div class="stat-label">行数</div><div class="stat-value">${summary.lineCount}</div></div>
      <div class="stat-box"><div class="stat-label">错误 / 警告</div><div class="stat-value">${summary.errorCount} / ${summary.warningCount}</div></div>
      <div class="stat-box"><div class="stat-label">节点数</div><div class="stat-value">${summary.proxyCount}</div></div>
      <div class="stat-box"><div class="stat-label">策略组 / 规则</div><div class="stat-value">${summary.groupCount} / ${summary.ruleCount}</div></div>
    `;

    if (result.issues.length === 0) {
      issuesEl.innerHTML = `
        <div class="callout callout-pass">
          <strong>未发现常见语法或基础结构错误。</strong><br />
          提示：不同客户端内核（如 Mihomo、Stash、旧版 Clash）对实验性字段的支持仍有差异，导入客户端后请结合运行日志进一步确认。
        </div>
      `;
      return;
    }

    issuesEl.innerHTML = result.issues
      .map((issue) => {
        const badgeClass =
          issue.severity === 'error'
            ? 'badge-error'
            : issue.severity === 'warning'
              ? 'badge-warn'
              : 'badge-accent';
        const label =
          issue.severity === 'error' ? 'ERROR' : issue.severity === 'warning' ? 'WARN' : 'INFO';
        return `
          <article class="issue-item ${issue.severity}">
            <div class="issue-head">
              <span class="badge ${badgeClass}">${label}</span>
              <span>${escapeHtml(issue.location)}</span>
              <span class="inline-code">${escapeHtml(issue.code)}</span>
            </div>
            <div style="font-size:0.88rem;">${escapeHtml(issue.message)}</div>
            <p class="issue-hint">修复建议：${escapeHtml(issue.suggestion)}</p>
          </article>
        `;
      })
      .join('');
  };

  const runValidation = (): void => {
    draftYaml = editor.value;
    renderResult(validateClashYaml(draftYaml));
  };

  editor.value = draftYaml;
  renderResult(lastResult);

  editor.addEventListener('input', runValidation);
  btnRun?.addEventListener('click', () => {
    runValidation();
    showToast('已完成本地 YAML 检查');
  });
  btnLoadValid?.addEventListener('click', () => {
    editor.value = BASIC_VALID_SAMPLE;
    runValidation();
    showToast('已载入基础示例配置');
  });
  btnLoadIssues?.addEventListener('click', () => {
    editor.value = COMMON_ISSUES_SAMPLE;
    runValidation();
    showToast('已载入包含常见问题的示例配置');
  });
  btnClear?.addEventListener('click', () => {
    editor.value = '';
    runValidation();
    showToast('已清空输入内容');
  });
  btnCopy?.addEventListener('click', () => {
    void copyToClipboard(formatReportAsText(lastResult), '已复制检查报告');
  });
}
