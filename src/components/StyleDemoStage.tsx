import React, { useEffect, useState } from 'react';
import {
  PAGE_ARCHETYPES,
  STYLE_DEMOS,
  STYLE_DEMO_MAP,
  type PageArchetypeId,
  type StyleDemoId,
  type StyleDemoSpec,
} from '../data/styleDemos';

const DASHBOARD_ROWS = [
  { id: 'WF-409', name: 'Checkout Token Sync', region: 'ap-northeast-1', latency: '38ms', delta: '-12%', status: 'active' as const },
  { id: 'WF-412', name: 'Agent Diff Evaluator', region: 'us-west-2', latency: '114ms', delta: '+4%', status: 'active' as const },
  { id: 'WF-418', name: 'Billing Webhook Retry', region: 'eu-central-1', latency: '420ms', delta: '+28%', status: 'warn' as const },
  { id: 'WF-421', name: 'Design Registry Build', region: 'ap-northeast-1', latency: '52ms', delta: '-8%', status: 'active' as const },
  { id: 'WF-425', name: 'Rate-Limit Guardrail', region: 'us-east-1', latency: '29ms', delta: '-3%', status: 'active' as const },
];

function isValidStyle(v: string | null): v is StyleDemoId {
  return !!v && v in STYLE_DEMO_MAP;
}

function isValidView(v: string | null): v is PageArchetypeId {
  return !!v && PAGE_ARCHETYPES.some((a) => a.id === v);
}

export default function StyleDemoStage() {
  const [styleId, setStyleId] = useState<StyleDemoId>('linear');
  const [view, setView] = useState<PageArchetypeId>('landing');
  const [xray, setXray] = useState(false);
  const [compact, setCompact] = useState(false);

  // Interactive demo states inside the replicated pages
  const [dashFilter, setDashFilter] = useState<'all' | 'active' | 'warn'>('all');
  const [annualBilling, setAnnualBilling] = useState(true);
  const [apiTab, setApiTab] = useState<'request' | 'response'>('request');
  const [optUpdate, setOptUpdate] = useState(true);
  const [kbdMode, setKbdMode] = useState(true);
  const [auditLog, setAuditLog] = useState(false);
  const [routeMode, setRouteMode] = useState<'fast' | 'balanced' | 'strict'>('balanced');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('style');
    const v = params.get('view');
    if (isValidStyle(s)) setStyleId(s);
    if (isValidView(v)) setView(v);
  }, []);

  function selectStyle(next: StyleDemoId) {
    setStyleId(next);
    const url = new URL(window.location.href);
    url.searchParams.set('style', next);
    window.history.replaceState({}, '', url.toString());
  }

  function selectView(next: PageArchetypeId) {
    setView(next);
    const url = new URL(window.location.href);
    url.searchParams.set('view', next);
    window.history.replaceState({}, '', url.toString());
  }

  const spec: StyleDemoSpec = STYLE_DEMO_MAP[styleId];
  const t = spec.tokens;
  const filteredRows = DASHBOARD_ROWS.filter((r) => (dashFilter === 'all' ? true : r.status === dashFilter));

  const labelTransform = t.uppercaseLabels ? ('uppercase' as const) : ('none' as const);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Control Dock */}
      <div className="card" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Row 1: 8 Style Switches */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.06em' }}>
              STEP 01 · 选择要复刻的标杆视觉与交互风格（8 套实时引擎）
            </span>
            <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--accent-ink)' }}>
              当前：{spec.name}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
            {STYLE_DEMOS.map((item) => {
              const active = item.id === styleId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectStyle(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '9px 11px',
                    borderRadius: 8,
                    border: active ? '1.5px solid var(--ink)' : '1px solid var(--line-strong)',
                    background: active ? 'var(--ink)' : 'var(--bg)',
                    color: active ? 'var(--bg)' : 'var(--ink)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 140ms ease',
                  }}
                >
                  <span style={{ fontSize: 12.5, fontWeight: active ? 600 : 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.shortName}
                  </span>
                  <span style={{ display: 'flex', gap: 3, flexShrink: 0 }}>
                    {item.swatches.slice(0, 3).map((hex) => (
                      <span
                        key={hex}
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: 2,
                          background: hex,
                          border: '1px solid rgba(128,128,128,0.4)',
                        }}
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: 5 Common Web Page Archetypes + Inspector Tools */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            paddingTop: 14,
            borderTop: '1px solid var(--line)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)', marginRight: 4 }}>
              STEP 02 · 网页形态
            </span>
            {PAGE_ARCHETYPES.map((arch) => (
              <button
                key={arch.id}
                type="button"
                className={`pill ${view === arch.id ? 'active' : ''}`}
                onClick={() => selectView(arch.id)}
              >
                {arch.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pill ${xray ? 'active' : ''}`}
              onClick={() => setXray((v) => !v)}
            >
              {xray ? '关闭 X-Ray 透视' : 'X-Ray 基因透视'}
            </button>
            <button
              type="button"
              className={`pill ${compact ? 'active' : ''}`}
              onClick={() => setCompact((v) => !v)}
            >
              {compact ? '切回桌面全宽' : '窄屏视口预览'}
            </button>
            <button
              type="button"
              className="btn primary"
              style={{ padding: '6px 12px', fontSize: 12 }}
              onClick={() =>
                (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(
                  spec.designMdSnippet,
                  `已复制「${spec.shortName}」的 DESIGN.md 风格契约`
                )
              }
            >
              复制风格 DESIGN.md
            </button>
          </div>
        </div>
      </div>

      {/* Optional X-Ray Style Genome Strip */}
      {xray && (
        <div className="card" style={{ padding: '16px 20px', background: 'var(--surface)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--accent-ink)', letterSpacing: '0.08em' }}>
                X-RAY STYLE GENOME · {spec.era}
              </span>
              <h3 style={{ margin: '4px 0 0', fontSize: 16 }}>{spec.name} — 为什么这套风格一眼高级？</h3>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              {spec.swatches.map((hex) => (
                <span
                  key={hex}
                  className="font-mono-tech"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    padding: '3px 8px',
                    borderRadius: 4,
                    border: '1px solid var(--line-strong)',
                    background: 'var(--bg)',
                  }}
                >
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: hex, border: '1px solid rgba(128,128,128,0.35)' }} />
                  {hex.toUpperCase()}
                </span>
              ))}
              <span className="tag">圆角 {t.radius} / 按钮 {t.btnRadius}</span>
            </div>
          </div>

          <div className="grid-3" style={{ gap: 12 }}>
            <div style={{ padding: '10px 12px', borderRadius: 6, background: 'var(--bg)', border: '1px solid var(--line)', fontSize: 12.5 }}>
              <div className="font-mono-tech" style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>01 · 表面与层级</div>
              <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{spec.designNotes.surface}</div>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: 6, background: 'var(--bg)', border: '1px solid var(--line)', fontSize: 12.5 }}>
              <div className="font-mono-tech" style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>02 · 排版与密度</div>
              <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{spec.designNotes.typography}</div>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: 6, background: 'var(--bg)', border: '1px solid var(--line)', fontSize: 12.5 }}>
              <div className="font-mono-tech" style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>03 · 色彩与克制纪律</div>
              <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{spec.designNotes.discipline}</div>
            </div>
          </div>
        </div>
      )}

      {/* Live Replicated Browser Stage */}
      <div
        style={{
          width: compact ? 430 : '100%',
          maxWidth: '100%',
          margin: '0 auto',
          borderRadius: 12,
          border: '1px solid var(--line-strong)',
          overflow: 'hidden',
          boxShadow: '0 20px 50px -24px rgba(0,0,0,0.22)',
          transition: 'width 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Browser Chrome Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            background: t.isDark ? '#090a0c' : '#ecebe6',
            borderBottom: `1px solid ${t.line}`,
            color: t.isDark ? '#8a8f98' : '#57534e',
            fontSize: 11.5,
            fontFamily: t.monoFont,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: t.isDark ? '#2a2d35' : '#cfcdc6' }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: t.isDark ? '#2a2d35' : '#cfcdc6' }} />
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: t.isDark ? '#2a2d35' : '#cfcdc6' }} />
          </div>
          <div
            style={{
              padding: '3px 12px',
              borderRadius: 5,
              background: t.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.75)',
              border: `1px solid ${t.line}`,
              fontSize: 11,
            }}
          >
            {spec.id}.demo.studio/{view}
          </div>
          <div style={{ fontSize: 10.5 }}>{compact ? '430px' : 'Desktop'}</div>
        </div>

        {/* Live Rendered Page Surface */}
        <div
          style={{
            background: t.bg,
            backgroundImage: t.heroGlow !== 'none' ? t.heroGlow : undefined,
            color: t.ink,
            fontFamily: t.bodyFont,
            minHeight: 580,
            transition: 'background-color 180ms ease, color 180ms ease',
            position: 'relative',
          }}
        >
          {/* ===== ARCHETYPE 01: SAAS LANDING PAGE ===== */}
          {view === 'landing' && (
            <div>
              {/* Demo Navbar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: compact ? '14px 18px' : '16px 32px',
                  borderBottom: `1px solid ${t.line}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <span
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: t.btnRadius,
                      background: t.accent,
                      color: t.accentInk,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 11,
                      fontFamily: t.monoFont,
                      fontWeight: 700,
                    }}
                  >
                    A
                  </span>
                  <span style={{ fontWeight: 600, fontSize: 14, letterSpacing: '-0.01em' }}>
                    {spec.shortName} Cloud
                  </span>
                </div>

                {!compact && (
                  <div style={{ display: 'flex', gap: 22, fontSize: 13, color: t.inkMuted }}>
                    <span>产品能力</span>
                    <span>架构文档</span>
                    <span>定价方案</span>
                    <span>更新日志</span>
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {!compact && (
                    <span style={{ fontSize: 12.5, color: t.inkMuted, padding: '6px 10px' }}>登录</span>
                  )}
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: 500,
                      padding: '7px 14px',
                      borderRadius: t.btnRadius,
                      background: t.accent,
                      color: t.accentInk,
                      textTransform: labelTransform,
                      fontFamily: t.uppercaseLabels ? t.monoFont : t.bodyFont,
                    }}
                  >
                    开始试用
                  </span>
                </div>
              </div>

              {/* Hero Section */}
              <div style={{ padding: compact ? '34px 20px 28px' : '56px 40px 40px', maxWidth: 960, margin: '0 auto' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 10px', borderRadius: t.btnRadius, border: `1px solid ${t.lineStrong}`, background: t.surface, fontSize: 11, fontFamily: t.monoFont, color: t.inkMuted }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.accent }} />
                  <span style={{ textTransform: labelTransform }}>RELEASE 2.6 · 零延迟边缘推理引擎</span>
                </div>

                <h2
                  style={{
                    margin: '18px 0 14px',
                    fontFamily: t.headingFont,
                    fontSize: compact ? 30 : 44,
                    lineHeight: 1.12,
                    letterSpacing: t.headingTracking,
                    fontWeight: t.headingWeight,
                    color: t.ink,
                    maxWidth: '18ch',
                  }}
                >
                  为高标准工程团队打造的新一代产品工作流
                </h2>

                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: t.inkMuted, maxWidth: '52ch' }}>
                  把需求规格、设计令牌、接口沙盒与线上监控收束进同一套极速界面。消除反复确认的摩擦，让每一次发布都清晰可控。
                </p>

                <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      padding: '10px 18px',
                      borderRadius: t.btnRadius,
                      background: t.accent,
                      color: t.accentInk,
                      fontSize: 13.5,
                      fontWeight: 500,
                      boxShadow: t.shadow,
                      fontFamily: t.uppercaseLabels ? t.monoFont : t.bodyFont,
                      textTransform: labelTransform,
                    }}
                  >
                    免费部署第一个项目 →
                  </span>
                  <span
                    style={{
                      padding: '10px 18px',
                      borderRadius: t.btnRadius,
                      background: t.surface,
                      color: t.ink,
                      border: `1px solid ${t.lineStrong}`,
                      fontSize: 13.5,
                      fontWeight: 500,
                      fontFamily: t.uppercaseLabels ? t.monoFont : t.bodyFont,
                      textTransform: labelTransform,
                    }}
                  >
                    查看实时架构沙盒
                  </span>
                </div>

                {/* 3-Column Bento Value Grid */}
                <div
                  style={{
                    marginTop: 38,
                    display: 'grid',
                    gridTemplateColumns: compact ? '1fr' : 'repeat(3, minmax(0, 1fr))',
                    gap: t.showCrosshairs ? 0 : 14,
                    border: t.showCrosshairs ? `1px solid ${t.line}` : 'none',
                  }}
                >
                  {[
                    { code: '01', title: '50ms 本地乐观更新', body: '交互先于网络返回立即生效，键盘流与状态切换零卡顿等待。', metric: 'P95 38ms' },
                    { code: '02', title: '单一语义令牌真相源', body: 'W3C DTCG 令牌直接同步给设计稿与 AI Coding Agent，明暗双主题零色偏。', metric: '0 硬编码' },
                    { code: '03', title: '全链路可溯源发布', body: '每次界面与接口变更自带红绿 Diff 与一键回滚点，告别盲目上线。', metric: '99.98% SLA' },
                  ].map((b, idx) => (
                    <div
                      key={b.code}
                      style={{
                        padding: 20,
                        background: t.surface,
                        borderRadius: t.showCrosshairs ? 0 : t.radius,
                        border: t.showCrosshairs ? 'none' : `1px solid ${t.line}`,
                        borderRight: t.showCrosshairs && !compact && idx < 2 ? `1px solid ${t.line}` : undefined,
                        borderBottom: t.showCrosshairs && compact && idx < 2 ? `1px solid ${t.line}` : undefined,
                        boxShadow: t.showCrosshairs ? 'none' : t.shadow,
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 14,
                      }}
                    >
                      {t.showCrosshairs && (
                        <span style={{ position: 'absolute', top: 6, right: 8, fontFamily: t.monoFont, fontSize: 11, color: t.lineStrong }}>+</span>
                      )}
                      <div>
                        <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.accent, marginBottom: 8 }}>{b.code}</div>
                        <div style={{ fontFamily: t.headingFont, fontSize: 16, fontWeight: t.headingWeight, letterSpacing: t.headingTracking, marginBottom: 6 }}>
                          {b.title}
                        </div>
                        <div style={{ fontSize: 13, lineHeight: 1.6, color: t.inkMuted }}>{b.body}</div>
                      </div>
                      <div style={{ fontFamily: t.monoFont, fontSize: 12, color: t.ink, fontVariantNumeric: 'tabular-nums', paddingTop: 10, borderTop: `1px solid ${t.line}` }}>
                        {b.metric}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===== ARCHETYPE 02: DASHBOARD & DATA TABLE ===== */}
          {view === 'dashboard' && (
            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '210px minmax(0, 1fr)', minHeight: 580 }}>
              {/* Sidebar */}
              {!compact && (
                <aside
                  style={{
                    borderRight: `1px solid ${t.line}`,
                    background: t.surface,
                    padding: '18px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px' }}>
                      <strong style={{ fontSize: 13.5 }}>{spec.shortName} Ops</strong>
                      <span style={{ fontFamily: t.monoFont, fontSize: 10, padding: '2px 5px', borderRadius: 4, border: `1px solid ${t.lineStrong}`, color: t.inkMuted }}>PRO</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      {['总览仪表盘', '工作流队列', '实时日志流', '配额与账单', '团队与权限'].map((nav, i) => (
                        <div
                          key={nav}
                          style={{
                            padding: '7px 10px',
                            borderRadius: t.btnRadius,
                            fontSize: 12.5,
                            fontWeight: i === 0 ? 600 : 400,
                            background: i === 0 ? t.accentSoft : 'transparent',
                            color: i === 0 ? t.ink : t.inkMuted,
                            borderLeft: i === 0 ? `2px solid ${t.accent}` : '2px solid transparent',
                          }}
                        >
                          {nav}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ padding: '10px', borderRadius: t.radius, background: t.surfaceAlt, border: `1px solid ${t.line}`, fontSize: 11.5, color: t.inkMuted }}>
                    <div style={{ fontFamily: t.monoFont, fontSize: 10, color: t.ink }}>快捷键提示</div>
                    <div style={{ marginTop: 4 }}>按 ⌘K 唤起全局命令</div>
                  </div>
                </aside>
              )}

              {/* Main Workspace */}
              <div style={{ padding: compact ? '20px 16px' : '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: t.monoFont, fontSize: 10.5, color: t.inkMuted, textTransform: labelTransform }}>
                      PRODUCTION CLUSTER · AP-NORTHEAST-1
                    </div>
                    <h3 style={{ margin: '4px 0 0', fontFamily: t.headingFont, fontSize: 22, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>
                      实时吞吐与工作流健康度
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    {([
                      ['all', '全部 (5)'],
                      ['active', '正常 (4)'],
                      ['warn', '告警 (1)'],
                    ] as const).map(([k, lbl]) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setDashFilter(k)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: t.btnRadius,
                          border: `1px solid ${dashFilter === k ? t.accent : t.lineStrong}`,
                          background: dashFilter === k ? t.accent : t.surface,
                          color: dashFilter === k ? t.accentInk : t.ink,
                          fontSize: 12,
                          cursor: 'pointer',
                        }}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4 KPI Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: compact ? 'repeat(2, 1fr)' : 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
                  {[
                    { label: '24h 请求量', val: '1,482,910', delta: '+14.2%', good: true },
                    { label: 'P95 响应延迟', val: '42 ms', delta: '-9.4%', good: true },
                    { label: '前缀缓存命中', val: '91.4%', delta: '+3.1%', good: true },
                    { label: '异常重试率', val: '0.18%', delta: '+0.06%', good: false },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      style={{
                        padding: '14px 16px',
                        borderRadius: t.radius,
                        background: t.surface,
                        border: `1px solid ${t.line}`,
                        boxShadow: t.shadow,
                      }}
                    >
                      <div style={{ fontSize: 11.5, color: t.inkMuted, textTransform: labelTransform, fontFamily: t.uppercaseLabels ? t.monoFont : t.bodyFont }}>
                        {kpi.label}
                      </div>
                      <div style={{ marginTop: 8, fontSize: 21, fontWeight: 600, fontFamily: t.monoFont, fontVariantNumeric: 'tabular-nums' }}>
                        {kpi.val}
                      </div>
                      <div style={{ marginTop: 4, fontSize: 11.5, fontFamily: t.monoFont, color: kpi.good ? t.positive : t.negative }}>
                        {kpi.delta} vs 昨日
                      </div>
                    </div>
                  ))}
                </div>

                {/* Data Table */}
                <div style={{ borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, overflow: 'hidden', boxShadow: t.shadow }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: compact ? '1fr auto' : '90px 1.6fr 1.1fr 90px 80px 90px',
                      padding: '10px 16px',
                      background: t.surfaceAlt,
                      borderBottom: `1px solid ${t.line}`,
                      fontSize: 11,
                      fontFamily: t.monoFont,
                      color: t.inkMuted,
                      textTransform: labelTransform,
                    }}
                  >
                    {!compact && <span>ID</span>}
                    <span>工作流名称</span>
                    {!compact && <span>区域节点</span>}
                    {!compact && <span style={{ textAlign: 'right' }}>P95 延迟</span>}
                    {!compact && <span style={{ textAlign: 'right' }}>变化</span>}
                    <span style={{ textAlign: 'right' }}>状态</span>
                  </div>

                  {filteredRows.map((row, idx) => (
                    <div
                      key={row.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: compact ? '1fr auto' : '90px 1.6fr 1.1fr 90px 80px 90px',
                        padding: '12px 16px',
                        borderBottom: idx < filteredRows.length - 1 ? `1px solid ${t.line}` : 'none',
                        alignItems: 'center',
                        fontSize: 13,
                      }}
                    >
                      {!compact && <span style={{ fontFamily: t.monoFont, fontSize: 11.5, color: t.inkMuted }}>{row.id}</span>}
                      <span style={{ fontWeight: 500 }}>{row.name}</span>
                      {!compact && <span style={{ fontFamily: t.monoFont, fontSize: 12, color: t.inkMuted }}>{row.region}</span>}
                      {!compact && <span style={{ fontFamily: t.monoFont, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{row.latency}</span>}
                      {!compact && (
                        <span
                          style={{
                            fontFamily: t.monoFont,
                            textAlign: 'right',
                            fontVariantNumeric: 'tabular-nums',
                            color: row.delta.startsWith('-') ? t.positive : t.negative,
                          }}
                        >
                          {row.delta}
                        </span>
                      )}
                      <span style={{ textAlign: 'right' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            fontSize: 11,
                            fontFamily: t.monoFont,
                            padding: '2px 8px',
                            borderRadius: t.btnRadius,
                            background: row.status === 'active' ? `${t.positive}1f` : `${t.negative}1f`,
                            color: row.status === 'active' ? t.positive : t.negative,
                          }}
                        >
                          <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor' }} />
                          {row.status === 'active' ? 'HEALTHY' : 'RETRY'}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===== ARCHETYPE 03: PRICING MATRIX ===== */}
          {view === 'pricing' && (
            <div style={{ padding: compact ? '28px 18px' : '44px 36px', maxWidth: 960, margin: '0 auto' }}>
              <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 28px' }}>
                <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.accent, letterSpacing: '0.08em' }}>TRANSPARENT PRICING</div>
                <h2 style={{ margin: '8px 0 10px', fontFamily: t.headingFont, fontSize: compact ? 26 : 34, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>
                  清晰的三档方案，10 秒做出决策
                </h2>
                <p style={{ margin: 0, fontSize: 14, color: t.inkMuted }}>
                  无隐藏附加费，所有方案均包含完整 W3C 令牌同步与版本回滚保护。
                </p>

                {/* Interactive Billing Toggle */}
                <div
                  style={{
                    marginTop: 20,
                    display: 'inline-flex',
                    padding: 4,
                    borderRadius: t.btnRadius,
                    background: t.surfaceAlt,
                    border: `1px solid ${t.line}`,
                    gap: 4,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setAnnualBilling(false)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: t.btnRadius,
                      border: 'none',
                      background: !annualBilling ? t.surface : 'transparent',
                      color: !annualBilling ? t.ink : t.inkMuted,
                      fontSize: 12.5,
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    按月付费
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnualBilling(true)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: t.btnRadius,
                      border: 'none',
                      background: annualBilling ? t.accent : 'transparent',
                      color: annualBilling ? t.accentInk : t.inkMuted,
                      fontSize: 12.5,
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    按年付费 · 省 20%
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
                {[
                  {
                    tier: 'STARTER',
                    name: '个人开发者',
                    price: annualBilling ? '$0' : '$0',
                    desc: '适合独立作品集、实验项目与个人品味训练。',
                    rec: false,
                    features: ['无限静态站点导出', '8 套风格契约模板', '社区标准支持', '7 天操作历史'],
                    cta: '免费开始',
                  },
                  {
                    tier: 'STUDIO',
                    name: '研发与设计团队',
                    price: annualBilling ? '$39' : '$49',
                    desc: '面向需要统一设计系统与 AI Agent 协作的团队。',
                    rec: true,
                    features: ['无限团队成员与分支', 'GitHub CI 令牌自动同步', 'SSO 单点登录与 90 天审计', '专属高频响应支持'],
                    cta: '升级至 Studio',
                  },
                  {
                    tier: 'ENTERPRISE',
                    name: '企业私有化',
                    price: '定制',
                    desc: '面向金融、政企与多业务线规模化治理。',
                    rec: false,
                    features: ['私有云 / 内网离线部署', '99.99% 专属 SLA 保障', '定制行业设计规范审计', '专属架构师驻场陪跑'],
                    cta: '预约架构评估',
                  },
                ].map((plan) => (
                  <div
                    key={plan.tier}
                    style={{
                      padding: 22,
                      borderRadius: t.radius,
                      background: t.surface,
                      border: plan.rec ? `1.5px solid ${t.accent}` : `1px solid ${t.line}`,
                      boxShadow: plan.rec ? t.shadow : 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 18,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted }}>{plan.tier}</span>
                        {plan.rec && (
                          <span style={{ fontFamily: t.monoFont, fontSize: 10, padding: '2px 7px', borderRadius: t.btnRadius, background: t.accentSoft, color: t.accent, fontWeight: 600 }}>
                            RECOMMENDED
                          </span>
                        )}
                      </div>
                      <div style={{ marginTop: 8, fontSize: 16, fontWeight: 600 }}>{plan.name}</div>
                      <div style={{ marginTop: 12, display: 'flex', alignItems: 'baseline', gap: 4 }}>
                        <span style={{ fontFamily: t.headingFont, fontSize: 34, fontWeight: t.headingWeight, fontVariantNumeric: 'tabular-nums' }}>
                          {plan.price}
                        </span>
                        {plan.price !== '定制' && (
                          <span style={{ fontSize: 12, color: t.inkMuted }}>/ 席位 / 月</span>
                        )}
                      </div>
                      <p style={{ marginTop: 8, fontSize: 12.5, lineHeight: 1.55, color: t.inkMuted }}>{plan.desc}</p>

                      <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${t.line}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {plan.features.map((f) => (
                          <div key={f} style={{ fontSize: 12.5, display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ width: 5, height: 5, borderRadius: '50%', background: plan.rec ? t.accent : t.inkMuted, flexShrink: 0 }} />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      style={{
                        textAlign: 'center',
                        padding: '10px 14px',
                        borderRadius: t.btnRadius,
                        background: plan.rec ? t.accent : t.surfaceAlt,
                        color: plan.rec ? t.accentInk : t.ink,
                        border: plan.rec ? 'none' : `1px solid ${t.lineStrong}`,
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      {plan.cta}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== ARCHETYPE 04: DOCS & EDITORIAL READING ===== */}
          {view === 'docs' && (
            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '200px minmax(0, 1fr) 170px', minHeight: 580 }}>
              {/* Left TOC */}
              {!compact && (
                <aside style={{ borderRight: `1px solid ${t.line}`, padding: '22px 16px', background: t.surface }}>
                  <div style={{ fontFamily: t.monoFont, fontSize: 10.5, color: t.inkMuted, marginBottom: 12 }}>ARCHITECTURE</div>
                  {['01 · 为什么需要令牌分层', '02 · 语义变量命名规范', '03 · 接口与沙盒联动', '04 · 暗色模式对比度校准', '05 · CI 自动化拦截'].map((doc, idx) => (
                    <div
                      key={doc}
                      style={{
                        padding: '7px 8px',
                        fontSize: 12.5,
                        color: idx === 2 ? t.accent : t.inkMuted,
                        fontWeight: idx === 2 ? 600 : 400,
                        borderLeft: idx === 2 ? `2px solid ${t.accent}` : `1px solid ${t.line}`,
                        paddingLeft: 10,
                      }}
                    >
                      {doc}
                    </div>
                  ))}
                </aside>
              )}

              {/* Center Article */}
              <article style={{ padding: compact ? '24px 18px' : '34px 40px', maxWidth: '68ch' }}>
                <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.accent, marginBottom: 8 }}>GUIDE · 03 / API &amp; DESIGN TOKENS</div>
                <h2 style={{ margin: '0 0 14px', fontFamily: t.headingFont, fontSize: compact ? 24 : 30, fontWeight: t.headingWeight, letterSpacing: t.headingTracking, lineHeight: 1.2 }}>
                  用语义化设计令牌统一人类设计稿与 AI 代码输出
                </h2>
                <p style={{ fontSize: 14.5, lineHeight: 1.78, color: t.inkMuted, margin: '0 0 18px' }}>
                  在传统工作流中，设计稿中的色值常被硬编码为分散的十六进制字符串。一旦切换暗色主题或调整品牌基调，整个代码库就会出现不可预测的视觉断裂。通过引入 W3C DTCG 三层结构，组件只需声明语义意图，由底层令牌表接管全部视觉映射。
                </p>

                {/* Callout Box */}
                <div
                  style={{
                    padding: '13px 16px',
                    borderRadius: t.radius,
                    background: t.accentSoft,
                    borderLeft: `3px solid ${t.accent}`,
                    fontSize: 13,
                    lineHeight: 1.6,
                    marginBottom: 20,
                  }}
                >
                  <strong>核心准则：</strong>正文阅读宽度严格控制在 60–68ch 之间，行高保持 1.65–1.8，避免超宽屏幕下眼球换行迷失。
                </div>

                {/* Interactive Request / Response Sandbox */}
                <div style={{ borderRadius: t.radius, border: `1px solid ${t.lineStrong}`, background: t.surface, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: t.surfaceAlt, borderBottom: `1px solid ${t.line}` }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => setApiTab('request')}
                        style={{
                          padding: '4px 10px',
                          borderRadius: t.btnRadius,
                          border: 'none',
                          background: apiTab === 'request' ? t.accent : 'transparent',
                          color: apiTab === 'request' ? t.accentInk : t.inkMuted,
                          fontSize: 11.5,
                          fontFamily: t.monoFont,
                          cursor: 'pointer',
                        }}
                      >
                        POST /v1/tokens/validate
                      </button>
                      <button
                        type="button"
                        onClick={() => setApiTab('response')}
                        style={{
                          padding: '4px 10px',
                          borderRadius: t.btnRadius,
                          border: 'none',
                          background: apiTab === 'response' ? t.accent : 'transparent',
                          color: apiTab === 'response' ? t.accentInk : t.inkMuted,
                          fontSize: 11.5,
                          fontFamily: t.monoFont,
                          cursor: 'pointer',
                        }}
                      >
                        200 OK Response
                      </button>
                    </div>
                    <span style={{ fontFamily: t.monoFont, fontSize: 10.5, color: t.positive }}>LIVE SANDBOX</span>
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: 16,
                      fontFamily: t.monoFont,
                      fontSize: 12,
                      lineHeight: 1.65,
                      color: t.ink,
                      overflowX: 'auto',
                    }}
                  >
                    {apiTab === 'request'
                      ? `{
  "theme": "${spec.id}",
  "tokens": {
    "surface": "${t.surface}",
    "accent": "${t.accent}",
    "radius": "${t.radius}"
  },
  "enforceContrast": "WCAG-AA"
}`
                      : `{
  "status": "passed",
  "contrastRatio": "11.4:1",
  "hardcodedHexViolations": 0,
  "readyForAgent": true
}`}
                  </pre>
                </div>
              </article>

              {/* Right On This Page */}
              {!compact && (
                <aside style={{ borderLeft: `1px solid ${t.line}`, padding: '22px 16px', fontSize: 12, color: t.inkMuted }}>
                  <div style={{ fontFamily: t.monoFont, fontSize: 10.5, marginBottom: 10 }}>ON THIS PAGE</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span style={{ color: t.ink, fontWeight: 500 }}>三层令牌结构</span>
                    <span>阅读行宽纪律</span>
                    <span>实时接口校验</span>
                    <span>常见反模式</span>
                  </div>
                </aside>
              )}
            </div>
          )}

          {/* ===== ARCHETYPE 05: SETTINGS & FORM WORKBENCH ===== */}
          {view === 'settings' && (
            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '210px minmax(0, 1fr)', minHeight: 580 }}>
              {!compact && (
                <aside style={{ borderRight: `1px solid ${t.line}`, padding: '22px 14px', background: t.surface }}>
                  <div style={{ fontFamily: t.monoFont, fontSize: 10.5, color: t.inkMuted, padding: '0 8px', marginBottom: 10 }}>WORKSPACE SETTINGS</div>
                  {['通用与交互偏好', '安全与权限策略', 'Webhook 事件', '设计令牌同步', '危险操作区'].map((s, idx) => (
                    <div
                      key={s}
                      style={{
                        padding: '8px 10px',
                        borderRadius: t.btnRadius,
                        fontSize: 12.5,
                        background: idx === 0 ? t.accentSoft : 'transparent',
                        color: idx === 0 ? t.ink : t.inkMuted,
                        fontWeight: idx === 0 ? 600 : 400,
                      }}
                    >
                      {s}
                    </div>
                  ))}
                </aside>
              )}

              <div style={{ padding: compact ? '22px 18px' : '30px 36px', maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div>
                  <h3 style={{ margin: 0, fontFamily: t.headingFont, fontSize: 22, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>
                    通用与交互偏好
                  </h3>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5, color: t.inkMuted }}>
                    默认只暴露 80% 团队高频需要的核心开关，低频底层参数折叠至高级设置。
                  </p>
                </div>

                {/* Segmented Control */}
                <div style={{ padding: 18, borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>默认 AI 生成约束级别</div>
                    <div style={{ fontSize: 12.5, color: t.inkMuted, marginTop: 3 }}>控制生成界面时对 DESIGN.md 令牌的严格校验程度。</div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                    {([
                      ['fast', '探索草图'],
                      ['balanced', '标准平衡'],
                      ['strict', '严格零容忍'],
                    ] as const).map(([k, lbl]) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setRouteMode(k)}
                        style={{
                          padding: '9px 10px',
                          borderRadius: t.btnRadius,
                          border: `1px solid ${routeMode === k ? t.accent : t.lineStrong}`,
                          background: routeMode === k ? t.accentSoft : t.bg,
                          color: routeMode === k ? t.ink : t.inkMuted,
                          fontSize: 12.5,
                          fontWeight: routeMode === k ? 600 : 400,
                          cursor: 'pointer',
                        }}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Toggle Rows */}
                <div style={{ borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, overflow: 'hidden' }}>
                  {[
                    {
                      title: '本地乐观更新（Optimistic UI）',
                      desc: '状态切换与拖拽排序在 50ms 内即时反馈，后台静默对齐服务端。',
                      val: optUpdate,
                      toggle: () => setOptUpdate((v) => !v),
                    },
                    {
                      title: '键盘直达快捷键提示',
                      desc: '在高频按钮与菜单右侧显示等宽快捷键胶囊（如 ⌘K / E / Esc）。',
                      val: kbdMode,
                      toggle: () => setKbdMode((v) => !v),
                    },
                    {
                      title: '强制变更审计日志',
                      desc: '记录每一次设计令牌与权限修改的 Diff 快照，保留 90 天。',
                      val: auditLog,
                      toggle: () => setAuditLog((v) => !v),
                    },
                  ].map((row, idx) => (
                    <div
                      key={row.title}
                      style={{
                        padding: '15px 18px',
                        borderBottom: idx < 2 ? `1px solid ${t.line}` : 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 16,
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 500 }}>{row.title}</div>
                        <div style={{ fontSize: 12.5, color: t.inkMuted, marginTop: 3 }}>{row.desc}</div>
                      </div>
                      <button
                        type="button"
                        onClick={row.toggle}
                        aria-pressed={row.val}
                        style={{
                          width: 42,
                          height: 24,
                          borderRadius: 999,
                          border: `1px solid ${row.val ? t.accent : t.lineStrong}`,
                          background: row.val ? t.accent : t.surfaceAlt,
                          position: 'relative',
                          cursor: 'pointer',
                          flexShrink: 0,
                          transition: 'background-color 140ms ease',
                        }}
                      >
                        <span
                          style={{
                            position: 'absolute',
                            top: 2,
                            left: row.val ? 20 : 2,
                            width: 18,
                            height: 18,
                            borderRadius: '50%',
                            background: row.val ? t.accentInk : t.inkMuted,
                            transition: 'left 140ms ease',
                          }}
                        />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Danger Zone */}
                <div
                  style={{
                    padding: '16px 18px',
                    borderRadius: t.radius,
                    border: `1px solid ${t.negative}55`,
                    background: `${t.negative}0d`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: t.negative }}>删除当前工作区（不可逆）</div>
                    <div style={{ fontSize: 12, color: t.inkMuted, marginTop: 3 }}>
                      将永久清空 14 个设计令牌分支与 3 个 Webhook 密钥，无法恢复。
                    </div>
                  </div>
                  <span
                    style={{
                      padding: '7px 13px',
                      borderRadius: t.btnRadius,
                      border: `1px solid ${t.negative}`,
                      color: t.negative,
                      fontSize: 12.5,
                      fontWeight: 500,
                    }}
                  >
                    确认归档并删除
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
