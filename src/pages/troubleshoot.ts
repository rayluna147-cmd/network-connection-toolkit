import { renderBrandEntryCard } from '../components/brandBanner';
import { copyToClipboard, escapeHtml, showToast } from '../components/dom';
import {
  troubleshootScenarios,
  type DiagnosticBranch,
  type DiagnosticCommand,
  type TroubleshootScenario,
} from '../tools/troubleshooting/scenarios';

let activeScenarioId = troubleshootScenarios[0].id;
const selectedBranchByScenario: Record<string, string> = {};
const checkedStepsByBranch = new Map<string, Set<string>>();
let searchQuery = '';

function getBranchKey(scenarioId: string, branchId: string): string {
  return `${scenarioId}:${branchId}`;
}

function getBranchCheckedSet(scenarioId: string, branchId: string): Set<string> {
  const key = getBranchKey(scenarioId, branchId);
  let set = checkedStepsByBranch.get(key);
  if (!set) {
    set = new Set<string>();
    checkedStepsByBranch.set(key, set);
  }
  return set;
}

function resetBranchProgress(scenarioId: string, branchId: string): void {
  checkedStepsByBranch.delete(getBranchKey(scenarioId, branchId));
}

function renderCommandsBlock(commands: DiagnosticCommand[]): string {
  return `
    <div class="cmd-list" aria-label="跨平台诊断命令">
      ${commands
        .map(
          (item) => `
        <div class="cmd-card">
          <div class="cmd-card-head">
            <span class="cmd-os-badge">适用系统：${escapeHtml(item.os)}</span>
            <button type="button" class="btn btn-sm" data-copy-cmd="${escapeHtml(item.command)}">复制命令</button>
          </div>
          <pre class="code-block" style="margin:0;"><code>${escapeHtml(item.command)}</code></pre>
          <div class="cmd-details">
            <div><strong>命令用途：</strong>${escapeHtml(item.purpose)}</div>
            <div><strong>预期结果：</strong>${escapeHtml(item.expected)}</div>
            <div><strong>异常说明：</strong>${escapeHtml(item.abnormal)}</div>
            <div><strong>下一步建议：</strong>${escapeHtml(item.nextStep)}</div>
          </div>
        </div>
      `,
        )
        .join('')}
    </div>
  `;
}

export function renderTroubleshootPage(container: HTMLElement): void {
  const render = (): void => {
    const filtered = troubleshootScenarios.filter((s) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.platforms.toLowerCase().includes(q) ||
        s.branches.some(
          (b) =>
            b.label.toLowerCase().includes(q) || b.symptomSummary.toLowerCase().includes(q),
        )
      );
    });

    const active: TroubleshootScenario =
      filtered.find((s) => s.id === activeScenarioId) ?? filtered[0] ?? troubleshootScenarios[0];
    activeScenarioId = active.id;

    const selectedBranchId = selectedBranchByScenario[active.id] ?? active.branches[0].id;
    const activeBranch: DiagnosticBranch =
      active.branches.find((b) => b.id === selectedBranchId) ?? active.branches[0];
    selectedBranchByScenario[active.id] = activeBranch.id;

    const checkedSet = getBranchCheckedSet(active.id, activeBranch.id);
    const totalSteps = activeBranch.steps.length;
    const completedCount = activeBranch.steps.filter((st) => checkedSet.has(st.id)).length;
    const progressPercent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
    const allCompleted = totalSteps > 0 && completedCount === totalSteps;

    container.innerHTML = `
      <div class="page-header">
        <div class="tag-list" style="margin-bottom:8px;">
          <span class="badge badge-accent">动态分支诊断 V2.2</span>
          <span class="badge">${troubleshootScenarios.length} 类故障分类</span>
          <span class="badge">跨平台命令标注</span>
        </div>
        <h1 class="page-title">交互式网络故障排查向导</h1>
        <p class="page-subtitle">
          先选择左侧故障分类，再选择具体现象分支，系统将动态加载该分支专属的排查清单、分系统本机命令、预期结果与下一步判断建议。
        </p>
      </div>

      <div class="callout callout-info" style="margin-bottom:18px;">
        <strong>透明声明：</strong>本向导仅提供结构化排查流程与分平台本机诊断命令参考，<strong>不会在网页中伪造实时网络测速、延迟或实际连通性检测结果</strong>。请结合本机终端输出与客户端日志判断实际状态。
      </div>

      <div class="troubleshoot-layout">
        <aside class="panel" style="padding:14px;">
          <div style="margin-bottom:10px;">
            <input
              type="search"
              id="troubleshoot-search"
              class="input"
              placeholder="筛选故障或现象（如 超时、DNS、TUN、iOS）"
              value="${escapeHtml(searchQuery)}"
            />
          </div>
          <div class="scenario-list" role="tablist" aria-label="故障场景列表">
            ${
              filtered.length === 0
                ? '<div style="padding:12px;color:var(--text-muted);font-size:0.86rem;">未匹配到相关故障场景</div>'
                : filtered
                    .map(
                      (s) => `
                  <button
                    type="button"
                    class="scenario-btn ${s.id === active.id ? 'active' : ''}"
                    data-scenario-id="${escapeHtml(s.id)}"
                    aria-selected="${s.id === active.id ? 'true' : 'false'}"
                  >
                    <span class="scenario-btn-title">${escapeHtml(s.title)}</span>
                    <span class="scenario-btn-meta">${escapeHtml(s.category)} · ${escapeHtml(s.platforms)} · ${s.branches.length} 个分支</span>
                  </button>
                `,
                    )
                    .join('')
            }
          </div>
        </aside>

        <section class="doc-surface" id="diagnostic-panel" aria-live="polite">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px;">
            <div>
              <div class="tag-list" style="margin-bottom:8px;">
                <span class="badge">${escapeHtml(active.category)}</span>
                <span class="badge">${escapeHtml(active.platforms)}</span>
                <span class="badge badge-pass" id="branch-progress-badge">当前分支已完成 ${completedCount} / ${totalSteps} 步（${progressPercent}%）</span>
              </div>
              <h2 style="margin:0 0 6px;">${escapeHtml(active.title)}</h2>
              <p style="margin:0;font-size:0.92rem;">${escapeHtml(active.summary)}</p>
            </div>
            <div class="tag-list">
              <button
                type="button"
                class="btn btn-sm"
                id="btn-reset-steps"
                title="仅重置当前分支的复选框与进度条"
              >重置当前进度</button>
              <button
                type="button"
                class="btn btn-sm"
                id="btn-restart-wizard"
                title="重新初始化当前诊断流程并恢复该分支初始状态"
              >重新开始</button>
            </div>
          </div>

          <div class="doc-card" style="margin-bottom:18px;">
            <div style="font-weight:600;font-size:0.93rem;margin-bottom:10px;color:var(--text-doc-primary);">
              第一步 · 选择具体故障现象：${escapeHtml(active.question)}
            </div>
            <div class="filter-bar" style="margin-bottom:12px;" role="radiogroup" aria-label="故障现象分支">
              ${active.branches
                .map(
                  (b) => `
                <button
                  type="button"
                  class="filter-pill ${b.id === activeBranch.id ? 'active' : ''}"
                  data-branch-id="${escapeHtml(b.id)}"
                  aria-pressed="${b.id === activeBranch.id ? 'true' : 'false'}"
                >${escapeHtml(b.label)}</button>
              `,
                )
                .join('')}
            </div>

            <div style="font-size:0.88rem;color:var(--text-doc-primary);margin-bottom:10px;" id="branch-symptom-summary">
              <strong>当前现象说明（${escapeHtml(activeBranch.label)}）：</strong>${escapeHtml(activeBranch.symptomSummary)}
            </div>

            <div class="doc-callout-guidance" id="branch-priority-guidance">
              <strong>优先排查方向：</strong>${escapeHtml(activeBranch.guidance)}
            </div>

            ${
              activeBranch.warningNote
                ? `<div class="doc-callout-warn" id="branch-warning-note">${escapeHtml(activeBranch.warningNote)}</div>`
                : ''
            }
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <h3 style="font-size:1rem;margin:0;" id="branch-steps-heading">
              第二步 · 专属排查清单（${escapeHtml(activeBranch.label)} · 共 ${totalSteps} 步）
            </h3>
            <span style="font-size:0.82rem;color:var(--text-doc-secondary);">
              切换分支时自动初始化对应分支，不继承其他分支进度
            </span>
          </div>

          <div class="progress-track" role="progressbar" aria-valuenow="${progressPercent}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-fill" style="width:${progressPercent}%;"></div>
          </div>

          ${
            allCompleted
              ? `
            <div class="doc-callout-complete">
              <strong>当前分支全部 ${totalSteps} 个排查步骤已核对完成。</strong>
              若问题仍未解决，请根据最后一步的日志或对照结果切换至更匹配的现象分支，或携带脱敏后的报错信息前往 FAQ / GitHub Issues 反馈。
            </div>
            <div style="margin-bottom:14px;">
              ${renderBrandEntryCard({
                contextTitle: '需要了解我方自有品牌官方服务？',
                contextHint:
                  '若排查确认当前故障源于原有节点或订阅服务不稳定，可前往品牌服务页查看我方自有品牌官方说明（当前待配置，不编造价格或测速）。',
                compact: true,
              })}
            </div>
          `
              : ''
          }

          <div id="branch-steps-list">
            ${activeBranch.steps
              .map((step, index) => {
                const isChecked = checkedSet.has(step.id);
                return `
                  <article class="step-card ${isChecked ? 'checked' : ''}" data-step-card="${escapeHtml(step.id)}">
                    <div class="step-header">
                      <input
                        type="checkbox"
                        class="step-checkbox"
                        id="chk-${escapeHtml(step.id)}"
                        data-step-id="${escapeHtml(step.id)}"
                        ${isChecked ? 'checked' : ''}
                      />
                      <div style="flex:1;min-width:0;">
                        <label for="chk-${escapeHtml(step.id)}" style="font-weight:600;color:var(--text-doc-primary);cursor:pointer;display:block;">
                          ${index + 1}. ${escapeHtml(step.title)}
                        </label>
                        <p style="margin:5px 0 0;font-size:0.88rem;">${escapeHtml(step.detail)}</p>
                        ${step.commands && step.commands.length > 0 ? renderCommandsBlock(step.commands) : ''}
                        <div class="step-meta-grid">
                          <div class="step-meta-box">
                            <strong>预期结果</strong>
                            ${escapeHtml(step.expectedResult)}
                          </div>
                          <div class="step-meta-box">
                            <strong>下一步判断建议</strong>
                            ${escapeHtml(step.nextAction)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </section>
      </div>
    `;

    const searchInput = container.querySelector<HTMLInputElement>('#troubleshoot-search');
    searchInput?.addEventListener('input', () => {
      searchQuery = searchInput.value;
      render();
      const refreshedInput = container.querySelector<HTMLInputElement>('#troubleshoot-search');
      if (refreshedInput) {
        refreshedInput.focus();
        refreshedInput.setSelectionRange(searchQuery.length, searchQuery.length);
      }
    });

    container.querySelectorAll<HTMLButtonElement>('[data-scenario-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextScenarioId = btn.dataset.scenarioId;
        if (!nextScenarioId || nextScenarioId === active.id) return;
        const targetScenario = troubleshootScenarios.find((s) => s.id === nextScenarioId);
        if (!targetScenario) return;
        activeScenarioId = targetScenario.id;
        const defaultBranchId = targetScenario.branches[0].id;
        selectedBranchByScenario[targetScenario.id] = defaultBranchId;
        resetBranchProgress(targetScenario.id, defaultBranchId);
        render();
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-branch-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextBranchId = btn.dataset.branchId;
        if (!nextBranchId || nextBranchId === activeBranch.id) return;
        // Re-initialize corresponding branch state on switch so progress is never inherited
        resetBranchProgress(active.id, activeBranch.id);
        resetBranchProgress(active.id, nextBranchId);
        selectedBranchByScenario[active.id] = nextBranchId;
        render();
      });
    });

    container.querySelectorAll<HTMLInputElement>('[data-step-id]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const id = chk.dataset.stepId;
        if (!id) return;
        const currentSet = getBranchCheckedSet(active.id, activeBranch.id);
        if (chk.checked) currentSet.add(id);
        else currentSet.delete(id);
        render();
      });
    });

    container.querySelectorAll<HTMLButtonElement>('[data-copy-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = btn.dataset.copyCmd;
        if (cmd) void copyToClipboard(cmd, '已复制诊断命令');
      });
    });

    // Button 1: 仅重置当前分支的复选框与进度条
    container.querySelector<HTMLButtonElement>('#btn-reset-steps')?.addEventListener('click', () => {
      resetBranchProgress(active.id, activeBranch.id);
      render();
      showToast('已重置当前分支的复选框与进度条');
    });

    // Button 2: 重新初始化当前诊断流程，恢复当前分支初始状态并回到流程起点
    container.querySelector<HTMLButtonElement>('#btn-restart-wizard')?.addEventListener('click', () => {
      resetBranchProgress(active.id, activeBranch.id);
      render();
      const panel = container.querySelector<HTMLElement>('#diagnostic-panel');
      panel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('已重新初始化当前诊断流程，恢复初始状态');
    });
  };

  render();
}
