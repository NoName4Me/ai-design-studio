import React, { useEffect, useRef, useState } from 'react';

type IntentKey = 'budget' | 'compare' | 'schedule';

const BASE_STEPS = [
  'Step 1 · 扫描项目结构与现有依赖',
  'Step 2 · 准备安装第三方 HTTP 与重试库 (requests + tenacity)',
  'Step 3 · 编写客户端封装与指数退避逻辑',
  'Step 4 · 运行单元测试并输出 Diff 报告',
];

export default function AiPatternsSandbox() {
  const [intent, setIntent] = useState<IntentKey>('budget');
  const [splitPct, setSplitPct] = useState(65);

  const [stepIdx, setStepIdx] = useState(-1);
  const [steered, setSteered] = useState(false);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  function startStream() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setStepIdx(0);
    setSteered(false);
    setRunning(true);
    timerRef.current = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= 4) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setRunning(false);
          return 4;
        }
        return prev + 1;
      });
    }, 1400);
  }

  function steerStream() {
    setSteered(true);
    (window as unknown as { studioToast?: (m: string) => void }).studioToast?.('已原地注入转向约束，后续步骤自动切换为零依赖方案');
  }

  function resetStream() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setStepIdx(-1);
    setSteered(false);
    setRunning(false);
  }

  const cost = Math.round(14200 * (1 - splitPct / 100) + 2900 * (splitPct / 100));
  const passRate = (96.5 - Math.max(0, splitPct - 60) * 0.14).toFixed(1);

  const steps = steered
    ? [
        BASE_STEPS[0],
        'Step 2 [STEERED] · 放弃外部依赖，改用 Python 标准库 urllib.request',
        'Step 3 [STEERED] · 手写 25 行零依赖指数退避封装',
        BASE_STEPS[3],
      ]
    : BASE_STEPS;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      {/* Pattern 1 */}
      <section>
        <div className="section-head">
          <div>
            <div className="kicker">PATTERN 01 · GENERATIVE UI</div>
            <h2>意图驱动微界面：别把决策问题吐成 800 字散文</h2>
          </div>
          <p>切换不同用户意图，体验直接操作微界面相对纯文本流的效率跃迁。</p>
        </div>

        <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', overflow: 'hidden' }}>
          <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--line)', background: 'var(--surface-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div className="pill-group">
              <button type="button" className={`pill ${intent === 'budget' ? 'active' : ''}`} onClick={() => setIntent('budget')}>意图：压低月度推理预算</button>
              <button type="button" className={`pill ${intent === 'compare' ? 'active' : ''}`} onClick={() => setIntent('compare')}>意图：3 个开源模型选型</button>
              <button type="button" className={`pill ${intent === 'schedule' ? 'active' : ''}`} onClick={() => setIntent('schedule')}>意图：跨时区评审会排期</button>
            </div>
            <span className="tag ok">INTENT -&gt; DIRECT MANIPULATION</span>
          </div>

          <div style={{ padding: 22 }}>
            {intent === 'budget' && (
              <div style={{ padding: 18, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--bg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                  <strong>动态路由预算调节器（替代 800 字文字建议）</strong>
                  <span className={`tag ${cost <= 8000 ? 'ok' : 'danger'}`}>预估月费：${cost.toLocaleString()} / $8,000</span>
                </div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 12 }}>
                  轻量模型分流比例（简单读文件/格式修复）：<strong>{splitPct}%</strong>
                  <input type="range" min={0} max={90} step={5} value={splitPct} onChange={(e) => setSplitPct(Number(e.target.value))} style={{ width: '100%', marginTop: 6 }} />
                </label>
                <div className="grid-3 font-mono-tech tabular" style={{ gap: 10, fontSize: 12.5 }}>
                  <div style={{ padding: 10, border: '1px solid var(--line)', borderRadius: 6, background: 'var(--surface)' }}>旗舰占比：<b>{100 - splitPct}%</b></div>
                  <div style={{ padding: 10, border: '1px solid var(--line)', borderRadius: 6, background: 'var(--surface)' }}>预估月费：<b>${cost.toLocaleString()}</b></div>
                  <div style={{ padding: 10, border: '1px solid var(--line)', borderRadius: 6, background: 'var(--surface)' }}>基准通过率：<b>{passRate}%</b></div>
                </div>
              </div>
            )}

            {intent === 'compare' && (
              <div style={{ padding: 18, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--bg)' }}>
                <div className="font-mono-tech" style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.8fr 0.8fr 0.9fr', fontSize: 11.5, color: 'var(--muted)', paddingBottom: 8, borderBottom: '1px solid var(--line)' }}>
                  <span>MODEL</span><span>KV / TOK</span><span>TPOT</span><span>VERDICT</span>
                </div>
                {[
                  { m: 'Flash-MoE (MLA)', kv: '890 B', t: '18 ms', v: '推荐首选', cls: 'ok' },
                  { m: 'Dense 70B FP8', kv: '160 KB', t: '31 ms', v: '备选', cls: '' },
                  { m: 'Dense 70B BF16', kv: '320 KB', t: '54 ms', v: '高并发 OOM', cls: 'danger' },
                ].map((r) => (
                  <div key={r.m} style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.8fr 0.8fr 0.9fr', fontSize: 13, padding: '10px 0', borderBottom: '1px solid var(--line)', alignItems: 'center' }}>
                    <strong>{r.m}</strong>
                    <span className="font-mono-tech tabular">{r.kv}</span>
                    <span className="font-mono-tech tabular">{r.t}</span>
                    <span><span className={`tag ${r.cls}`}>{r.v}</span></span>
                  </div>
                ))}
              </div>
            )}

            {intent === 'schedule' && (
              <div style={{ padding: 18, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--bg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <strong>唯一三地共同可用窗口（自动避开深夜）</strong>
                  <span className="tag accent">UTC 14:00</span>
                </div>
                <div className="grid-3" style={{ gap: 10 }}>
                  {[
                    { city: 'TOKYO (JST)', time: '23:00 - 23:45' },
                    { city: 'LONDON (GMT)', time: '14:00 - 14:45' },
                    { city: 'SF (PST)', time: '06:00 - 06:45' },
                  ].map((c) => (
                    <div key={c.city} style={{ padding: 12, border: '1px solid var(--line)', borderRadius: 6, background: 'var(--surface)' }}>
                      <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>{c.city}</div>
                      <strong className="tabular" style={{ fontSize: 14 }}>{c.time}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pattern 2 */}
      <section>
        <div className="section-head">
          <div>
            <div className="kicker">PATTERN 02 · STEERABLE STREAMING</div>
            <h2>流式中途纠偏（Steering）：不必等跑歪 30 步再重来</h2>
          </div>
          <p>把长程 Agent 步骤外显为可随时插话的轻轨，保留已完成上下文并原地转向。</p>
        </div>

        <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', overflow: 'hidden' }}>
          <div style={{ padding: '12px 18px', borderBottom: '1px solid var(--line)', background: 'var(--surface-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn primary" onClick={startStream}>启动 Agent 执行流</button>
              <button type="button" className="btn accent" disabled={!running || steered} onClick={steerStream}>
                中途插话：改用标准库，别装新依赖
              </button>
              <button type="button" className="btn" onClick={resetStream}>重置</button>
            </div>
            <span className={`tag ${running ? 'accent' : stepIdx >= 4 ? 'ok' : ''}`}>
              {running ? (steered ? 'STEERED MID-FLIGHT' : 'STREAMING') : stepIdx >= 4 ? (steered ? 'COMPLETED (STEERED)' : 'COMPLETED') : 'IDLE'}
            </span>
          </div>
          <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {steps.map((t, i) => {
              const isDone = i < stepIdx;
              const isActive = i === stepIdx;
              const border = isActive ? (steered && i >= 1 ? 'var(--signal)' : 'var(--accent)') : 'var(--line)';
              const bg = isActive ? (steered && i >= 1 ? 'var(--signal-soft)' : 'var(--accent-soft)') : 'var(--bg)';
              return (
                <div key={t} style={{ padding: '10px 14px', borderRadius: 6, border: `1px solid ${border}`, background: bg, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13.5 }}>
                  <span>{t}</span>
                  <span className={`tag ${isDone ? 'ok' : isActive ? 'accent' : ''}`}>
                    {isDone ? 'DONE' : isActive ? 'RUNNING' : 'PENDING'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pattern 3 */}
      <section>
        <div className="section-head">
          <div>
            <div className="kicker">PATTERN 03 · RISK-GATED APPROVAL</div>
            <h2>风险分级门禁：消除审批疲劳，守住不可逆底线</h2>
          </div>
          <p>按操作可逆性严格分为三层，绝不让低风险操作反复弹窗消耗注意力。</p>
        </div>

        <div className="grid-3">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <span className="tag ok">TIER 1 · READ-ONLY</span>
              <h3>静默执行 · 折叠轨迹</h3>
              <p>读文件、查日志、检索文档。默认直接执行并在单行状态条静默记录，零打断。</p>
            </div>
            <button type="button" className="btn" onClick={() => (window as unknown as { studioToast?: (m: string) => void }).studioToast?.('Tier 1 静默完成：已读取 4 个文件（0 打断）')}>
              体验静默反馈
            </button>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <span className="tag warn">TIER 2 · REVERSIBLE</span>
              <h3>乐观执行 · 一键撤销</h3>
              <p>修改草稿、整理标签、重命名文件。先落盘并展示清晰摘要，提供 1-Click Shadow Undo。</p>
            </div>
            <button type="button" className="btn" onClick={() => (window as unknown as { studioToast?: (m: string) => void }).studioToast?.('Tier 2 已应用更改 · 随时可一键撤销')}>
              体验乐观撤销
            </button>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <span className="tag danger">TIER 3 · IRREVERSIBLE</span>
              <h3>强制挂起 · 爆炸半径卡</h3>
              <p>对外发信、删生产数据、资金操作。强制显式卡片，高亮影响范围、Diff 与回滚方案。</p>
            </div>
            <button type="button" className="btn accent" onClick={() => (window as unknown as { studioToast?: (m: string) => void }).studioToast?.('Tier 3 已挂起：等待显式核对 Diff 与目标环境')}>
              体验高危挂起
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
