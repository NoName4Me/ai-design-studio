import React, { useState } from 'react';

interface Props {
  sliceId:
    | 'command-palette'
    | 'empty-state'
    | 'dense-table'
    | 'ai-steering'
    | 'destructive-guard'
    | 'progressive-form'
    | 'inline-diff'
    | 'pricing-matrix';
}

export default function XRaySlice({ sliceId }: Props) {
  const [xray, setXray] = useState(false);
  const [query, setQuery] = useState('');
  const [confirmText, setConfirmText] = useState('');
  const [showAdv, setShowAdv] = useState(false);
  const [diffStatus, setDiffStatus] = useState<'pending' | 'accepted' | 'rejected'>('pending');

  const commands = [
    { label: 'Export W3C Design Tokens (.tokens.json)', shortcut: 'E T' },
    { label: 'Switch Surface to Obsidian Dark', shortcut: 'G D' },
    { label: 'Run 9-State Completeness Audit', shortcut: 'A S' },
    { label: 'Open Pre-mortem Template', shortcut: 'P M' },
  ].filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  function renderSlice() {
    switch (sliceId) {
      case 'command-palette':
        return (
          <div style={{ width: '100%', maxWidth: 480, border: `1px solid ${xray ? 'var(--accent)' : 'var(--line-strong)'}`, borderRadius: 10, background: 'var(--surface-elevated)', overflow: 'hidden' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="输入命令或动作动词（如 Export / Audit）..."
                style={{ flex: 1, border: 0, outline: 'none', background: 'transparent', color: 'var(--ink)', fontSize: 13.5 }}
              />
              <span className="tag">ESC</span>
            </div>
            <div>
              {commands.map((c, i) => (
                <div
                  key={c.label}
                  style={{
                    padding: '10px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: i === 0 ? 'var(--surface-subtle)' : 'transparent',
                    borderBottom: '1px solid var(--line)',
                    fontSize: 13,
                  }}
                >
                  <span>{c.label}</span>
                  <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>{c.shortcut}</span>
                </div>
              ))}
            </div>
            {xray && (
              <div className="font-mono-tech" style={{ padding: '6px 14px', fontSize: 11, color: 'var(--accent-ink)', background: 'var(--accent-soft)' }}>
                X-RAY: 10px/14px 行内边距 · 首项默认高亮免多余 Tab · 动词前置利于模糊匹配
              </div>
            )}
          </div>
        );

      case 'empty-state':
        return (
          <div style={{ width: '100%', maxWidth: 460, padding: 26, border: `1px dashed ${xray ? 'var(--accent)' : 'var(--line-strong)'}`, borderRadius: 10, background: 'var(--surface-elevated)', textAlign: 'center' }}>
            <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>0 EXPERIMENTS · READY TO START</div>
            <h4 style={{ margin: '8px 0 6px', fontSize: 16 }}>创建你的第一个 A/B 审美对照实验</h4>
            <p style={{ margin: '0 auto 16px', fontSize: 13.5, color: 'var(--ink-secondary)', maxWidth: '38ch' }}>
              对比无约束默认稿与注入 DESIGN.md 后的精修稿，5 分钟找出团队高频 Slop 问题。
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              <button type="button" className="btn primary">新建对照</button>
              <button type="button" className="btn">载入 SaaS 示例</button>
            </div>
            {xray && (
              <div className="font-mono-tech" style={{ marginTop: 14, fontSize: 11, color: 'var(--accent-ink)' }}>
                X-RAY: 价值主张 ≤ 38ch · 主次双出口（新建 + 示例）· 零冗余插画噪音
              </div>
            )}
          </div>
        );

      case 'dense-table':
        return (
          <div style={{ width: '100%', maxWidth: 500, border: `1px solid ${xray ? 'var(--accent)' : 'var(--line-strong)'}`, borderRadius: 8, background: '#111211', color: '#eeede7', fontFamily: 'var(--mono)', fontVariantNumeric: 'tabular-nums', overflow: 'hidden' }}>
            <div style={{ padding: '8px 14px', borderBottom: '1px solid #262724', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#8c8b83' }}>
              <span>NODE TELEMETRY · 15S WINDOW</span>
              <span style={{ color: '#59b884' }}>NOMINAL</span>
            </div>
            {[
              { k: 'MFU Utilization', v: '68.4%', d: '+4.2%', c: '#59b884' },
              { k: 'P99 TTFT', v: '412 ms', d: '+38 ms', c: '#e0a04f' },
              { k: 'Prefix Cache', v: '91.2%', d: '+1.8%', c: '#59b884' },
            ].map((r) => (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.8fr 0.8fr', padding: '10px 14px', borderBottom: '1px solid #1e1f1d', fontSize: 12.5 }}>
                <span>{r.k}</span>
                <span style={{ textAlign: 'right', fontWeight: 600 }}>{r.v}</span>
                <span style={{ textAlign: 'right', color: r.c }}>{r.d}</span>
              </div>
            ))}
            {xray && (
              <div style={{ padding: '6px 14px', fontSize: 11, color: '#f39a7f', background: '#2e1b15' }}>
                X-RAY: 主数值纯白降噪 · 语义色仅保留给 Delta 列 · 全表右对齐 tabular-nums
              </div>
            )}
          </div>
        );

      case 'ai-steering':
        return (
          <div style={{ width: '100%', maxWidth: 480, border: `1px solid ${xray ? 'var(--accent)' : 'var(--line-strong)'}`, borderRadius: 10, background: 'var(--surface-elevated)', padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <strong style={{ fontSize: 13.5 }}>Agent 执行轨 · 可随时中途纠偏</strong>
              <span className="tag signal">CONFIDENCE 0.86</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5 }}>
              <div style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between' }}>
                <span>1. 扫描 14 个组件与 Token 定义</span><span className="tag ok">DONE</span>
              </div>
              <div style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--signal)', background: 'var(--signal-soft)', display: 'flex', justifyContent: 'space-between' }}>
                <span>2. [STEERED] 仅使用原生 CSS 变量，不引入新依赖</span><span className="tag signal">ACTIVE</span>
              </div>
            </div>
            {xray && (
              <div className="font-mono-tech" style={{ marginTop: 10, fontSize: 11, color: 'var(--accent-ink)' }}>
                X-RAY: 步骤外显 + 原地插话转向，保留已完成上下文而不打断重来
              </div>
            )}
          </div>
        );

      case 'destructive-guard':
        return (
          <div style={{ width: '100%', maxWidth: 460, border: `1px solid ${xray ? 'var(--accent)' : 'var(--danger)'}`, borderRadius: 10, background: 'var(--surface-elevated)', padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: 14, color: 'var(--danger)' }}>销毁生产数据表 · orders_legacy</strong>
              <span className="tag danger">IRREVERSIBLE</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 10 }}>
              爆炸半径：184,200 行历史记录将被永久清空，关联的 2 个 BI 报表将失效。
            </div>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="输入 orders_legacy 解锁"
              style={{ width: '100%', padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontFamily: 'var(--mono)', fontSize: 12, marginBottom: 10 }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="btn" onClick={() => setConfirmText('')}>取消</button>
              <button type="button" className="btn accent" disabled={confirmText !== 'orders_legacy'}>确认销毁</button>
            </div>
            {xray && (
              <div className="font-mono-tech" style={{ marginTop: 10, fontSize: 11, color: 'var(--accent-ink)' }}>
                X-RAY: 量化爆炸半径 + 精确命名确认，彻底消灭审批疲劳导致的误删
              </div>
            )}
          </div>
        );

      case 'progressive-form':
        return (
          <div style={{ width: '100%', maxWidth: 460, border: `1px solid ${xray ? 'var(--accent)' : 'var(--line-strong)'}`, borderRadius: 10, background: 'var(--surface-elevated)', padding: 18 }}>
            <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 12 }}>新建 Webhook 订阅</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input type="text" defaultValue="/api/v1/webhooks/billing-events" style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 12.5, fontFamily: 'var(--mono)' }} />
              <button
                type="button"
                onClick={() => setShowAdv((v) => !v)}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line)', background: 'var(--surface)', color: 'var(--ink-secondary)', fontSize: 12, cursor: 'pointer' }}
              >
                <span>{showAdv ? '收起高级参数' : '高级参数（已启用推荐默认）'}</span>
                <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)' }}>Timeout 30s · Retry 3x</span>
              </button>
              {showAdv && (
                <div className="grid-2" style={{ gap: 8, padding: 10, borderRadius: 6, background: 'var(--bg)', border: '1px solid var(--line)', fontSize: 12 }}>
                  <div>超时：<strong className="font-mono-tech">30,000 ms</strong></div>
                  <div>退避重试：<strong className="font-mono-tech">3 次指数退避</strong></div>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn primary" style={{ padding: '6px 12px', fontSize: 12.5 }}>创建订阅</button>
              </div>
            </div>
            {xray && (
              <div className="font-mono-tech" style={{ marginTop: 10, fontSize: 11, color: 'var(--accent-ink)' }}>
                X-RAY: 首屏仅暴露 1 个必填项 · 折叠区用 1 行摘要透明交代默认值
              </div>
            )}
          </div>
        );

      case 'inline-diff':
        return (
          <div style={{ width: '100%', maxWidth: 490, border: `1px solid ${xray ? 'var(--accent)' : 'var(--line-strong)'}`, borderRadius: 10, background: 'var(--surface-elevated)', overflow: 'hidden' }}>
            <div style={{ padding: '9px 14px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
              <span className="font-mono-tech">src/client.ts · HUNK 1/1</span>
              <span className="font-mono-tech" style={{ color: 'var(--ok)' }}>+2 / -1</span>
            </div>
            <pre style={{ margin: 0, padding: '12px 14px', background: 'var(--code-bg)', color: 'var(--code-ink)', fontFamily: 'var(--mono)', fontSize: 11.5, lineHeight: 1.6 }}>
              <span>  const res = await fetch(url);</span>
              {'\n'}
              <span style={{ color: '#f87171', opacity: diffStatus === 'accepted' ? 0.35 : 1 }}>- return res.json();</span>
              {'\n'}
              <span style={{ color: '#4ade80', opacity: diffStatus === 'rejected' ? 0.35 : 1 }}>+ if (!res.ok) throw new ApiError(res.status);</span>
              {'\n'}
              <span style={{ color: '#4ade80', opacity: diffStatus === 'rejected' ? 0.35 : 1 }}>+ return res.json();</span>
            </pre>
            <div style={{ padding: '9px 14px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="tag">{diffStatus === 'pending' ? 'WAITING REVIEW' : diffStatus === 'accepted' ? 'ACCEPTED' : 'REJECTED'}</span>
              <div style={{ display: 'flex', gap: 6 }}>
                <button type="button" className="btn" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setDiffStatus('rejected')}>Reject</button>
                <button type="button" className="btn primary" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => setDiffStatus('accepted')}>Accept Hunk</button>
              </div>
            </div>
            {xray && (
              <div className="font-mono-tech" style={{ padding: '6px 14px', fontSize: 11, color: 'var(--accent-ink)', background: 'var(--accent-soft)' }}>
                X-RAY: 保留上下文原地红绿对比 · 逐块采纳拒绝 · 绝不黑盒覆盖
              </div>
            )}
          </div>
        );

      case 'pricing-matrix':
        return (
          <div style={{ width: '100%', maxWidth: 520, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            {[
              { name: 'Starter', price: '$0', quota: '20 req/min', cta: '免费开始', primary: false },
              { name: 'Studio', price: '$49', quota: '120 req/min', cta: '升级 Studio', primary: true },
              { name: 'Scale', price: '$199', quota: '600 req/min', cta: '联系定制', primary: false },
            ].map((plan) => (
              <div
                key={plan.name}
                style={{
                  padding: 14,
                  borderRadius: 8,
                  border: `1.5px solid ${plan.primary ? 'var(--ink)' : 'var(--line)'}`,
                  background: 'var(--surface-elevated)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: 13.5 }}>{plan.name}</strong>
                    {plan.primary && <span className="tag accent" style={{ fontSize: 9.5 }}>推荐</span>}
                  </div>
                  <div className="font-editorial tabular" style={{ fontSize: 24, fontWeight: 600, marginTop: 6 }}>{plan.price}</div>
                  <div className="font-mono-tech tabular" style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{plan.quota}</div>
                </div>
                <button type="button" className={`btn ${plan.primary ? 'primary' : ''}`} style={{ width: '100%', justifyContent: 'center', padding: '5px 8px', fontSize: 11.5 }}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        );
    }
  }

  return (
    <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', overflow: 'hidden', margin: '24px 0' }}>
      <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--line)', background: 'var(--surface-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>INTERACTIVE TEARDOWN SLICE</span>
        <button type="button" className={`pill ${xray ? 'active' : ''}`} onClick={() => setXray((v) => !v)}>
          {xray ? '关闭 X 光网格透视' : '开启 X 光网格透视'}
        </button>
      </div>
      <div className={xray ? 'xray-active' : ''} style={{ padding: 28, display: 'flex', justifyContent: 'center', background: 'var(--bg)' }}>
        {renderSlice()}
      </div>
    </div>
  );
}
