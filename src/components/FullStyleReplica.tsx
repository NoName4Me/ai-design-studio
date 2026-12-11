import { useState } from 'react';
import {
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
];

export default function FullStyleReplica({
  styleId,
  archetype,
  compact,
}: {
  styleId: StyleDemoId;
  archetype: PageArchetypeId;
  compact: boolean;
}) {
  const spec: StyleDemoSpec = STYLE_DEMO_MAP[styleId];
  const t = spec.tokens;
  const labelTransform = t.uppercaseLabels ? ('uppercase' as const) : ('none' as const);

  // Interactive demo states
  const [dashFilter, setDashFilter] = useState<'all' | 'active' | 'warn'>('all');
  const [annualBilling, setAnnualBilling] = useState(true);
  const [apiTab, setApiTab] = useState<'request' | 'response'>('request');
  const [optUpdate, setOptUpdate] = useState(true);
  const [kbdMode, setKbdMode] = useState(true);
  const [auditLog, setAuditLog] = useState(false);
  const [routeMode, setRouteMode] = useState<'fast' | 'balanced' | 'strict'>('balanced');
  const [rayQuery, setRayQuery] = useState('');
  const [activeKey, setActiveKey] = useState('PLAY');
  const [activeCite, setActiveCite] = useState<number>(1);
  const [diffStatus, setDiffStatus] = useState<'pending' | 'accepted' | 'rejected'>('pending');
  const [slashBlock, setSlashBlock] = useState<'callout' | 'table' | 'code'>('callout');
  const [figRadius, setFigRadius] = useState<number>(8);

  const filteredRows = DASHBOARD_ROWS.filter((r) => (dashFilter === 'all' ? true : r.status === dashFilter));

  return (
    <div
      style={{
        width: compact ? 430 : '100%',
        maxWidth: '100%',
        margin: '0 auto',
        borderRadius: 10,
        border: '1px solid var(--line-strong)',
        overflow: 'hidden',
        boxShadow: '0 20px 48px -24px rgba(0,0,0,0.28)',
        transition: 'width 200ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Browser Chrome */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '9px 14px',
          background: spec.isDark ? '#08090b' : '#ebe9e3',
          borderBottom: `1px solid ${t.line}`,
          color: spec.isDark ? '#8a8f98' : '#57534e',
          fontSize: 11,
          fontFamily: t.monoFont,
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: spec.isDark ? '#2a2d35' : '#cbc8bf' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: spec.isDark ? '#2a2d35' : '#cbc8bf' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: spec.isDark ? '#2a2d35' : '#cbc8bf' }} />
        </div>
        <span>{spec.id}.specimen / {archetype}</span>
        <span>{compact ? '430px' : 'Desktop'}</span>
      </div>

      {/* Live Replicated Surface */}
      <div
        style={{
          background: t.bg,
          backgroundImage: t.heroGlow !== 'none' ? t.heroGlow : undefined,
          color: t.ink,
          fontFamily: t.bodyFont,
          minHeight: 480,
          position: 'relative',
        }}
      >
        {/* === 01: LINEAR === */}
        {archetype === 'landing' && styleId === 'linear' && (
          <div style={{ padding: compact ? '24px 18px' : '36px 40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 20, borderBottom: `1px solid ${t.line}` }}>
              <span style={{ fontWeight: 600, fontSize: 14, letterSpacing: '-0.02em' }}>Linear</span>
              {!compact && (
                <div style={{ display: 'flex', gap: 22, fontSize: 12.5, color: t.inkMuted }}>
                  <span>Features</span><span>Method</span><span>Customers</span><span>Changelog</span>
                </div>
              )}
              <span style={{ padding: '6px 12px', borderRadius: 6, background: t.accent, color: '#fff', fontSize: 12, fontWeight: 500 }}>Open App</span>
            </div>

            <div style={{ marginTop: 32, maxWidth: 660 }}>
              <h2 style={{ margin: 0, fontSize: compact ? 28 : 40, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.1 }}>
                Linear is a purpose-built tool for planning and building products
              </h2>
              <p style={{ marginTop: 14, fontSize: 14.5, color: t.inkMuted, lineHeight: 1.6, maxWidth: '50ch' }}>
                Meet the system for modern software development. Streamline issues, projects, and product roadmaps with 50ms local-first speed.
              </p>
            </div>

            <div style={{ marginTop: 28, borderRadius: 10, border: `1px solid ${t.lineStrong}`, background: t.surface, overflow: 'hidden', boxShadow: t.shadow }}>
              <div style={{ padding: '10px 16px', borderBottom: `1px solid ${t.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: t.inkMuted }}>
                <span style={{ fontFamily: t.monoFont }}>INBOX · CYCLE 14 (68% COMPLETE)</span>
                <span style={{ fontFamily: t.monoFont, padding: '2px 7px', borderRadius: 4, border: `1px solid ${t.lineStrong}` }}>Press C to create</span>
              </div>
              {[
                ['ENG-204', 'Migrate color tokens to W3C DTCG 2025.10 JSON', 'In Progress', 'High', t.accent],
                ['ENG-209', 'Eliminate layout shift on async skeleton hydration', 'In Review', 'Urgent', t.negative],
                ['ENG-214', 'Add keyboard-first command palette filtering', 'Done', 'Medium', t.positive],
                ['ENG-218', 'Enforce tabular-nums across telemetry tables', 'Todo', 'Low', t.inkMuted],
              ].map(([id, title, state, prio, dot], idx) => (
                <div key={id} style={{ display: 'grid', gridTemplateColumns: compact ? '1fr auto' : '84px 1fr 100px 76px', gap: 12, alignItems: 'center', padding: '11px 16px', borderBottom: idx < 3 ? `1px solid ${t.line}` : 'none', fontSize: 13 }}>
                  {!compact && <span style={{ fontFamily: t.monoFont, fontSize: 11.5, color: t.inkMuted }}>{id}</span>}
                  <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot, flexShrink: 0 }} />
                    <span>{title}</span>
                  </span>
                  {!compact && <span style={{ fontSize: 11.5, color: t.inkMuted }}>{state}</span>}
                  <span style={{ fontFamily: t.monoFont, fontSize: 11, textAlign: 'right', color: t.inkMuted }}>{prio}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === 02: STRIPE === */}
        {archetype === 'landing' && styleId === 'stripe' && (
          <div style={{ padding: compact ? '26px 18px' : '40px 44px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 24 }}>
              <strong style={{ fontSize: 18, letterSpacing: '-0.04em', color: t.ink }}>stripe</strong>
              {!compact && (
                <div style={{ display: 'flex', gap: 22, fontSize: 13, color: t.inkMuted, fontWeight: 500 }}>
                  <span>Products</span><span>Solutions</span><span>Developers</span><span>Pricing</span>
                </div>
              )}
              <span style={{ padding: '7px 14px', borderRadius: 999, background: t.accent, color: '#fff', fontSize: 12.5, fontWeight: 600 }}>Sign in →</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.15fr 0.85fr', gap: 36, alignItems: 'center', marginTop: 18 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: compact ? 32 : 44, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.08, color: t.ink }}>
                  Financial infrastructure to grow your revenue
                </h2>
                <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.65, color: t.inkMuted }}>
                  Accept payments, offer financial services, and implement custom revenue models—from your first transaction to your billionth.
                </p>
                <div style={{ marginTop: 22, display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ padding: '10px 18px', borderRadius: 999, background: t.accent, color: '#fff', fontSize: 13.5, fontWeight: 600 }}>Start now →</span>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: t.accent }}>Contact sales →</span>
                </div>
              </div>

              <div style={{ background: t.surface, borderRadius: 14, padding: 24, boxShadow: t.shadow, border: `1px solid ${t.line}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 14, borderBottom: `1px solid ${t.line}` }}>
                  <div>
                    <div style={{ fontSize: 12, color: t.inkMuted }}>AI Design Studio OS</div>
                    <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>Team License · Annual</div>
                  </div>
                  <div style={{ fontFamily: t.monoFont, fontSize: 18, fontWeight: 700 }}>$468.00</div>
                </div>
                <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 11.5, color: t.inkMuted, marginBottom: 4 }}>Card information</div>
                    <div style={{ padding: '9px 12px', borderRadius: 7, border: `1px solid ${t.lineStrong}`, fontFamily: t.monoFont, fontSize: 13, display: 'flex', justifyContent: 'space-between' }}>
                      <span>4242 4242 4242 4242</span>
                      <span style={{ color: t.accent, fontWeight: 600 }}>VISA</span>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    <div style={{ padding: '9px 12px', borderRadius: 7, border: `1px solid ${t.lineStrong}`, fontFamily: t.monoFont, fontSize: 12.5, color: t.inkMuted }}>12 / 28</div>
                    <div style={{ padding: '9px 12px', borderRadius: 7, border: `1px solid ${t.lineStrong}`, fontFamily: t.monoFont, fontSize: 12.5, color: t.inkMuted }}>CVC 424</div>
                  </div>
                  <div style={{ marginTop: 6, padding: '11px', borderRadius: 8, background: t.ink, color: '#fff', textAlign: 'center', fontSize: 13.5, fontWeight: 600 }}>
                    Pay $468.00
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === 03: VERCEL GEIST === */}
        {archetype === 'landing' && styleId === 'vercel' && (
          <div style={{ padding: compact ? '20px 16px' : '32px 36px' }}>
            <div style={{ border: `1px solid ${t.line}`, background: t.surface, position: 'relative' }}>
              <span style={{ position: 'absolute', top: -9, left: -5, fontFamily: t.monoFont, fontSize: 14, color: t.lineStrong }}>+</span>
              <span style={{ position: 'absolute', top: -9, right: -5, fontFamily: t.monoFont, fontSize: 14, color: t.lineStrong }}>+</span>

              <div style={{ padding: compact ? '34px 20px' : '54px 44px', textAlign: 'center', borderBottom: `1px solid ${t.line}` }}>
                <h2 style={{ margin: 0, fontSize: compact ? 30 : 44, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1.08 }}>
                  Your complete platform for the Web.
                </h2>
                <p style={{ margin: '16px auto 0', maxWidth: '52ch', fontSize: 15, color: t.inkMuted, lineHeight: 1.6 }}>
                  Vercel provides the developer tools and cloud infrastructure to build, scale, and secure a faster, more personalized web.
                </p>
                <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 10 }}>
                  <span style={{ padding: '10px 20px', borderRadius: 999, background: '#000', color: '#fff', fontSize: 13, fontWeight: 500 }}>▲ Start Deploying</span>
                  <span style={{ padding: '10px 20px', borderRadius: 999, border: `1px solid ${t.lineStrong}`, fontSize: 13, fontWeight: 500 }}>Get a Demo</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr' }}>
                <div style={{ padding: 26, borderRight: compact ? 'none' : `1px solid ${t.line}`, borderBottom: compact ? `1px solid ${t.line}` : 'none' }}>
                  <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted }}>GIT-CONNECTED DEPLOYS</div>
                  <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.025em', marginTop: 8 }}>From localhost to production, in seconds.</div>
                  <div style={{ marginTop: 14, padding: 12, borderRadius: 6, background: t.bg, border: `1px solid ${t.line}`, fontFamily: t.monoFont, fontSize: 11.5, lineHeight: 1.65 }}>
                    <div>$ git push origin main</div>
                    <div style={{ color: t.inkMuted }}>Enumerating objects: 14, done.</div>
                    <div style={{ color: t.positive }}>READY · Production deployed in 1.4s (hnd1)</div>
                  </div>
                </div>
                <div style={{ padding: 26 }}>
                  <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted }}>EDGE NETWORK TELEMETRY</div>
                  <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.025em', marginTop: 8 }}>Zero-config global caching &amp; rollback.</div>
                  <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ padding: 12, border: `1px solid ${t.line}`, background: t.bg }}>
                      <div style={{ fontFamily: t.monoFont, fontSize: 10, color: t.inkMuted }}>GLOBAL P95</div>
                      <div style={{ fontFamily: t.monoFont, fontSize: 22, fontWeight: 700, marginTop: 4 }}>24ms</div>
                    </div>
                    <div style={{ padding: 12, border: `1px solid ${t.line}`, background: t.bg }}>
                      <div style={{ fontFamily: t.monoFont, fontSize: 10, color: t.inkMuted }}>CACHE HIT</div>
                      <div style={{ fontFamily: t.monoFont, fontSize: 22, fontWeight: 700, marginTop: 4 }}>98.4%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === 04: AESOP === */}
        {archetype === 'landing' && styleId === 'aesop' && (
          <div style={{ padding: compact ? '28px 20px' : '44px 52px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 22, borderBottom: `1px solid ${t.line}` }}>
              <span style={{ fontFamily: t.headingFont, fontSize: 20, letterSpacing: '0.02em' }}>Aēsop.</span>
              {!compact && (
                <div style={{ display: 'flex', gap: 24, fontSize: 12.5, color: t.inkMuted }}>
                  <span>Skin Care</span><span>Hand &amp; Body</span><span>Fragrance</span><span>Read</span>
                </div>
              )}
              <span style={{ fontSize: 12.5 }}>Cart (0)</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.15fr 0.85fr', gap: 44, alignItems: 'center', marginTop: 36 }}>
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.12em', color: t.inkMuted, textTransform: 'uppercase' }}>Eau de Parfum · Woody, Earthy</div>
                <h2 style={{ margin: '14px 0 18px', fontFamily: t.headingFont, fontSize: compact ? 28 : 38, fontWeight: 400, lineHeight: 1.22, color: t.ink }}>
                  Hwyl: an evocative scent of Hinoki forest and quiet moss.
                </h2>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.8, color: t.inkMuted, maxWidth: '44ch' }}>
                  Formulated without hurry. Smoky notes open to warm spices and deep cypress, housed in UV-protective amber glass designed to sit quietly on any shelf.
                </p>
                <div style={{ marginTop: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 36, padding: '14px 20px', border: `1px solid ${t.lineStrong}`, fontSize: 13 }}>
                  <span>Explore formulation</span>
                  <span>→</span>
                </div>
              </div>

              <div style={{ background: t.surfaceAlt, border: `1px solid ${t.line}`, padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
                <svg width="96" height="190" viewBox="0 0 96 190" fill="none">
                  <rect x="35" y="6" width="26" height="22" fill="#23201d" />
                  <rect x="31" y="28" width="34" height="12" fill="#352f29" />
                  <path d="M22 54C22 45 28 40 36 40H60C68 40 74 45 74 54V176H22V54Z" fill="#6b4423" />
                  <rect x="22" y="76" width="52" height="68" fill="#f7f4e8" />
                  <text x="48" y="96" textAnchor="middle" fill="#2c2925" fontFamily="Georgia, serif" fontSize="11">Aēsop.</text>
                  <line x1="30" y1="106" x2="66" y2="106" stroke="#2c2925" strokeWidth="0.7" />
                  <text x="48" y="121" textAnchor="middle" fill="#5e5850" fontFamily="sans-serif" fontSize="6.5">HWYL · 50 mL</text>
                  <text x="48" y="132" textAnchor="middle" fill="#5e5850" fontFamily="sans-serif" fontSize="5.5">EAU DE PARFUM</text>
                </svg>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', color: t.inkMuted }}>50 mL · 1.6 fl oz</div>
              </div>
            </div>
          </div>
        )}

        {/* === 05: TEENAGE ENGINEERING === */}
        {archetype === 'landing' && styleId === 'teenage' && (
          <div style={{ padding: compact ? '22px 16px' : '34px 40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottom: `1px solid ${t.lineStrong}`, fontFamily: t.monoFont, fontSize: 11.5 }}>
              <span>TEENAGE ENGINEERING · FIELD SYSTEM</span>
              <span>MODEL OP-XY / REV 04</span>
            </div>

            <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.15fr 0.85fr', gap: 24, alignItems: 'stretch' }}>
              <div style={{ background: t.surface, border: `1px solid ${t.lineStrong}`, borderRadius: 4, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18 }}>
                <div style={{ background: '#111111', color: '#f5f5f2', padding: 16, borderRadius: 3, fontFamily: t.monoFont }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#8a8a85' }}>
                    <span>STEP SEQUENCER · MODE: {activeKey}</span>
                    <span style={{ color: t.accent }}>● 124.0 BPM</span>
                  </div>
                  <svg width="100%" height="64" viewBox="0 0 280 64" style={{ marginTop: 10 }}>
                    <line x1="0" y1="32" x2="280" y2="32" stroke="#2c2c2a" strokeWidth="1" />
                    <polyline fill="none" stroke="#ff4d00" strokeWidth="2" points="0,32 24,32 38,10 56,54 78,20 98,44 124,8 148,50 176,26 204,40 232,14 256,32 280,32" />
                  </svg>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, textAlign: 'center' }}>
                  {[['CUTOFF', '#ff4d00'], ['RESO', '#2563eb'], ['DRIVE', '#737373'], ['MIX', '#141414']].map(([lbl, color]) => (
                    <div key={lbl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 46, height: 46, borderRadius: '50%', background: t.bg, border: `1.5px solid ${t.lineStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
                      </div>
                      <span style={{ fontFamily: t.monoFont, fontSize: 10, color: t.inkMuted }}>{lbl}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                  {['REC', 'PLAY', 'STEP', 'SHIFT'].map((k) => {
                    const on = activeKey === k;
                    return (
                      <button key={k} type="button" onClick={() => setActiveKey(k)} style={{ padding: '10px 0', borderRadius: 3, border: `1px solid ${t.lineStrong}`, background: on ? t.accent : t.bg, color: on ? '#fff' : t.ink, fontFamily: t.monoFont, fontSize: 11.5, fontWeight: 600, cursor: 'pointer' }}>
                        {k}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <h2 style={{ margin: 0, fontFamily: t.headingFont, fontSize: 24, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
                    PRECISION PORTABLE SEQUENCER.
                  </h2>
                  <p style={{ marginTop: 10, fontSize: 13.5, color: t.inkMuted, lineHeight: 1.65 }}>
                    Machined anodized aluminum enclosure. Every control carries a single physical function—zero decorative gradients, zero ambiguity.
                  </p>
                </div>

                <div style={{ borderTop: `1px solid ${t.lineStrong}`, fontFamily: t.monoFont, fontSize: 11.5 }}>
                  {[['CHASSIS', 'CNC ALUMINUM'], ['WEIGHT', '0.90 KG'], ['BATTERY', '16 HOURS USB-C'], ['AUDIO', '24-BIT / 96 KHZ']].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: `1px solid ${t.line}` }}>
                      <span style={{ color: t.inkMuted }}>{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === 06: EDITORIAL PRESS === */}
        {archetype === 'landing' && styleId === 'editorial' && (
          <div style={{ padding: compact ? '28px 20px' : '44px 52px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingBottom: 16, borderBottom: `1px solid ${t.lineStrong}` }}>
              <span style={{ fontFamily: t.headingFont, fontSize: 20, fontWeight: 600 }}>KINFOLK / PRESS</span>
              <span style={{ fontFamily: t.monoFont, fontSize: 11, color: t.accent }}>ISSUE NO. 14 · WINTER 2026</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.4fr 0.6fr', gap: 40, marginTop: 34, alignItems: 'start' }}>
              <div>
                <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted, letterSpacing: '0.08em' }}>FEATURE ESSAY · DESIGN ENGINEERING</div>
                <h2 style={{ margin: '12px 0 18px', fontFamily: t.headingFont, fontSize: compact ? 30 : 42, fontWeight: 600, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
                  Why Great Digital Tools Feel Like Well-Bound Books
                </h2>
                <p style={{ fontSize: 15, lineHeight: 1.85, color: t.inkMuted, maxWidth: '54ch', margin: 0 }}>
                  When software stops shouting with badges and neon banners, readers slow down. Proportion, warm paper contrast, and a disciplined 62-character measure do more for comprehension than any animation ever could.
                </p>
                <div style={{ marginTop: 26, display: 'flex', gap: 18, alignItems: 'center', fontSize: 13 }}>
                  <span style={{ padding: '9px 16px', background: t.accent, color: '#fff', borderRadius: 4, fontWeight: 500 }}>Read Full Essay</span>
                  <span style={{ color: t.inkMuted }}>14 min read · Print Archive</span>
                </div>
              </div>

              <div style={{ background: '#1a1918', color: '#f7f5f0', padding: '26px 22px', borderLeft: `5px solid ${t.accent}`, minHeight: 280, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: t.monoFont, fontSize: 10, letterSpacing: '0.12em', opacity: 0.7 }}>MONOGRAPH 08</div>
                <div>
                  <div style={{ fontFamily: t.headingFont, fontSize: 22, lineHeight: 1.25 }}>The Craft of Quiet Interfaces</div>
                  <div style={{ width: 28, height: 2, background: t.accent, marginTop: 14 }} />
                </div>
                <div style={{ fontFamily: t.monoFont, fontSize: 10, opacity: 0.65 }}>STRIPE PRESS EDITION</div>
              </div>
            </div>
          </div>
        )}

        {/* === 07: RAYCAST === */}
        {archetype === 'landing' && styleId === 'raycast' && (
          <div style={{ padding: compact ? '28px 16px' : '46px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
            <div style={{ textAlign: 'center', maxWidth: 520 }}>
              <h2 style={{ margin: 0, fontSize: compact ? 26 : 34, fontWeight: 600, letterSpacing: '-0.03em' }}>
                Your shortcut to everything.
              </h2>
              <p style={{ margin: '8px 0 0', fontSize: 14, color: t.inkMuted }}>
                Try typing in the command bar below—zero mouse clicks required.
              </p>
            </div>

            <div style={{ width: '100%', maxWidth: 600, borderRadius: 12, background: t.surface, border: `1px solid ${t.lineStrong}`, boxShadow: t.shadow, overflow: 'hidden' }}>
              <div style={{ padding: '12px 16px', borderBottom: `1px solid ${t.line}`, display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.accent }} />
                <input
                  type="text"
                  value={rayQuery}
                  onChange={(e) => setRayQuery(e.target.value)}
                  placeholder="Type to filter commands (e.g. Token, Deploy, Diff)..."
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: t.ink, fontSize: 14 }}
                />
                <span style={{ fontFamily: t.monoFont, fontSize: 10.5, color: t.inkMuted }}>ESC</span>
              </div>

              {[
                ['Export W3C Design Tokens JSON', 'Design System', '⌘ 1'],
                ['Deploy Static Site to GitHub Pages', 'CI / CD', '⌘ 2'],
                ['Open Inline Diff Reviewer', 'AI Agent', '⌘ 3'],
                ['Toggle X-Ray Grid Overlay', 'Inspector', '⌘ 4'],
              ]
                .filter(([cmd]) => !rayQuery.trim() || cmd.toLowerCase().includes(rayQuery.toLowerCase()))
                .map(([cmd, cat, key], idx) => (
                  <div key={cmd} style={{ padding: '11px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: idx === 0 ? t.accentSoft : 'transparent', borderLeft: idx === 0 ? `2px solid ${t.accent}` : '2px solid transparent' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 13.5, fontWeight: idx === 0 ? 500 : 400 }}>{cmd}</span>
                      <span style={{ fontSize: 11.5, color: t.inkMuted }}>{cat}</span>
                    </div>
                    <span style={{ fontFamily: t.monoFont, fontSize: 11, padding: '2px 6px', borderRadius: 4, background: t.surfaceAlt, color: t.inkMuted }}>{key}</span>
                  </div>
                ))}

              <div style={{ padding: '9px 16px', background: t.surfaceAlt, borderTop: `1px solid ${t.line}`, display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: t.monoFont, color: t.inkMuted }}>
                <span>Raycast · Local Speed</span>
                <span>↵ Run Command · ⌘K Actions</span>
              </div>
            </div>
          </div>
        )}

        {/* === 08: TRADINGVIEW === */}
        {archetype === 'landing' && styleId === 'tradingview' && (
          <div style={{ padding: compact ? '14px' : '20px 24px', display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.5fr 0.7fr', gap: 14 }}>
            <div style={{ background: t.surface, border: `1px solid ${t.line}`, borderRadius: 4, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottom: `1px solid ${t.line}`, fontFamily: t.monoFont, fontSize: 12 }}>
                <span>NVDA · NASDAQ · 15m</span>
                <span style={{ color: t.positive }}>142.84  +3.36 (+2.41%)</span>
              </div>
              <svg width="100%" height="260" viewBox="0 0 420 220" style={{ marginTop: 12 }}>
                {[36, 76, 116, 156, 196].map((y) => (
                  <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="#2a2e39" strokeWidth="1" />
                ))}
                {[
                  [28, 130, 168, true], [54, 112, 146, true], [80, 120, 152, false],
                  [106, 98, 136, true], [132, 84, 120, true], [158, 92, 118, false],
                  [184, 72, 108, true], [210, 64, 96, true], [236, 74, 102, false],
                  [262, 54, 88, true], [288, 46, 76, true], [314, 52, 74, false],
                  [340, 34, 66, true], [366, 26, 54, true], [392, 20, 44, true],
                ].map(([x, top, bot, up], i) => (
                  <g key={i}>
                    <line x1={x as number} y1={(top as number) - 10} x2={x as number} y2={(bot as number) + 10} stroke={up ? t.positive : t.negative} strokeWidth="1.5" />
                    <rect x={(x as number) - 6} y={top as number} width="12" height={(bot as number) - (top as number)} fill={up ? t.positive : t.negative} />
                  </g>
                ))}
              </svg>
            </div>

            <div style={{ background: t.surface, border: `1px solid ${t.line}`, borderRadius: 4, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted, paddingBottom: 8, borderBottom: `1px solid ${t.line}` }}>WATCHLIST · TABULAR-NUMS</div>
              {[
                ['NVDA', '142.84', '+2.41%', true],
                ['AAPL', '231.10', '+0.62%', true],
                ['MSFT', '418.22', '-0.44%', false],
                ['TSLA', '312.50', '+1.85%', true],
                ['BTCUSD', '96,410', '+3.12%', true],
                ['ETHUSD', '3,842', '-0.81%', false],
              ].map(([sym, px, d, up]) => (
                <div key={sym as string} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 10, padding: '6px 0', borderBottom: `1px solid ${t.line}`, fontFamily: t.monoFont, fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>
                  <span style={{ fontWeight: 600 }}>{sym as string}</span>
                  <span>{px as string}</span>
                  <span style={{ color: up ? t.positive : t.negative, minWidth: 54, textAlign: 'right' }}>{d as string}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === NEW 09: PERPLEXITY (Interactive Citation Trust) === */}
        {archetype === 'landing' && styleId === 'perplexity' && (
          <div style={{ padding: compact ? '24px 18px' : '34px 44px', maxWidth: 780, margin: '0 auto' }}>
            <h2 style={{ margin: 0, fontSize: compact ? 22 : 28, fontWeight: 600, letterSpacing: '-0.02em' }}>
              How do semantic design tokens prevent AI UI drift?
            </h2>

            {/* Clickable Source Cards */}
            <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)', gap: 10 }}>
              {[
                [1, 'W3C Design Tokens 2025.10', 'designtokens.org · Spec'],
                [2, 'Stripe Checkout Engineering', 'stripe.com · Architecture'],
                [3, 'NN/g Cognitive Load Study', 'nngroup.com · Research'],
              ].map(([idx, title, meta]) => {
                const selected = activeCite === idx;
                return (
                  <button
                    key={idx as number}
                    type="button"
                    onClick={() => setActiveCite(idx as number)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: 8,
                      background: selected ? t.accentSoft : t.surface,
                      border: `1px solid ${selected ? t.accent : t.line}`,
                      color: t.ink,
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 600 }}>[{idx as number}] {title as string}</div>
                    <div style={{ fontSize: 11, color: t.inkMuted, marginTop: 4, fontFamily: t.monoFont }}>{meta as string}</div>
                  </button>
                );
              })}
            </div>

            {/* 62ch Answer Body with Inline Clickable Citations */}
            <div style={{ marginTop: 22, fontSize: 14.5, lineHeight: 1.75, maxWidth: '62ch', color: t.ink }}>
              <p style={{ margin: '0 0 12px' }}>
                When UI components bind directly to semantic variables instead of raw hex codes, both human engineers and coding agents share a single contract
                <button type="button" onClick={() => setActiveCite(1)} style={{ marginLeft: 5, padding: '1px 6px', borderRadius: 4, border: 'none', background: activeCite === 1 ? t.accent : t.surfaceAlt, color: '#fff', fontFamily: t.monoFont, fontSize: 11, cursor: 'pointer' }}>1</button>.
              </p>
              <p style={{ margin: 0, color: t.inkMuted }}>
                Production teams also pair tokens with live interactive sandboxes
                <button type="button" onClick={() => setActiveCite(2)} style={{ marginLeft: 5, padding: '1px 6px', borderRadius: 4, border: 'none', background: activeCite === 2 ? t.accent : t.surfaceAlt, color: '#fff', fontFamily: t.monoFont, fontSize: 11, cursor: 'pointer' }}>2</button>
                {' '}and restrict visible options per screen to reduce decision latency
                <button type="button" onClick={() => setActiveCite(3)} style={{ marginLeft: 5, padding: '1px 6px', borderRadius: 4, border: 'none', background: activeCite === 3 ? t.accent : t.surfaceAlt, color: '#fff', fontFamily: t.monoFont, fontSize: 11, cursor: 'pointer' }}>3</button>.
              </p>
            </div>

            <div style={{ marginTop: 22, padding: '11px 14px', borderRadius: 8, background: t.surface, border: `1px solid ${t.line}`, fontSize: 12.5, color: t.inkMuted }}>
              <span style={{ color: t.accent, fontFamily: t.monoFont, marginRight: 8 }}>SOURCE [{activeCite}]</span>
              {activeCite === 1 && 'W3C DTCG 2025.10 defines vendor-neutral JSON schema separating Primitive, Semantic, and Component layers.'}
              {activeCite === 2 && 'Stripe embeds live runnable sandboxes next to API docs to eliminate static-doc friction.'}
              {activeCite === 3 && 'Hick’s Law confirms decision time grows logarithmically with ungrouped controls.'}
            </div>
          </div>
        )}

        {/* === NEW 10: CURSOR (Interactive Inline Diff Hunk) === */}
        {archetype === 'landing' && styleId === 'cursor' && (
          <div style={{ padding: compact ? '20px 14px' : '28px 34px', fontFamily: t.monoFont }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, paddingBottom: 14, borderBottom: `1px solid ${t.line}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5 }}>
                <span>src/components/PricingCard.tsx</span>
                <span style={{ color: t.positive }}>+3</span>
                <span style={{ color: t.negative }}>-2</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" onClick={() => setDiffStatus('rejected')} style={{ padding: '5px 10px', borderRadius: 5, border: `1px solid ${t.lineStrong}`, background: diffStatus === 'rejected' ? 'rgba(248,113,113,0.2)' : t.surface, color: t.ink, fontSize: 11.5, cursor: 'pointer' }}>
                  Reject (⌘N)
                </button>
                <button type="button" onClick={() => setDiffStatus('accepted')} style={{ padding: '5px 10px', borderRadius: 5, border: 'none', background: diffStatus === 'accepted' ? t.positive : t.accent, color: '#09111a', fontSize: 11.5, fontWeight: 600, cursor: 'pointer' }}>
                  Accept Hunk (⌘Y)
                </button>
              </div>
            </div>

            <div style={{ marginTop: 16, borderRadius: 8, border: `1px solid ${t.line}`, background: t.surface, overflow: 'hidden', fontSize: 12.5, lineHeight: 1.8 }}>
              <div style={{ padding: '2px 14px', color: t.inkMuted }}>24  export function PricingCard() {'{'}</div>
              <div style={{ padding: '2px 14px', color: t.inkMuted }}>25    return (</div>
              {diffStatus !== 'accepted' && (
                <>
                  <div style={{ padding: '2px 14px', background: 'rgba(248,113,113,0.15)', color: '#fca5a5' }}>
                    -26     &lt;div className=&quot;bg-gradient-to-r from-purple-500 to-pink-500 shadow-2xl&quot;&gt;
                  </div>
                  <div style={{ padding: '2px 14px', background: 'rgba(248,113,113,0.15)', color: '#fca5a5' }}>
                    -27       &lt;span&gt;HOT AI SUPER PLAN&lt;/span&gt;
                  </div>
                </>
              )}
              {diffStatus !== 'rejected' && (
                <>
                  <div style={{ padding: '2px 14px', background: 'rgba(74,222,128,0.13)', color: '#86efac' }}>
                    +26     &lt;div className=&quot;bg-[var(--surface)] border border-[var(--line)]&quot;&gt;
                  </div>
                  <div style={{ padding: '2px 14px', background: 'rgba(74,222,128,0.13)', color: '#86efac' }}>
                    +27       &lt;span className=&quot;font-mono text-xs&quot;&gt;STUDIO PLAN · 02&lt;/span&gt;
                  </div>
                  <div style={{ padding: '2px 14px', background: 'rgba(74,222,128,0.13)', color: '#86efac' }}>
                    +28       &lt;strong className=&quot;tabular-nums&quot;&gt;$49 / seat&lt;/strong&gt;
                  </div>
                </>
              )}
              <div style={{ padding: '2px 14px', color: t.inkMuted }}>29      &lt;/div&gt;</div>
            </div>

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5, color: t.inkMuted }}>
              <span>
                Status: <strong style={{ color: diffStatus === 'accepted' ? t.positive : diffStatus === 'rejected' ? t.negative : t.accent }}>{diffStatus.toUpperCase()}</strong>
              </span>
              {diffStatus !== 'pending' && (
                <button type="button" onClick={() => setDiffStatus('pending')} style={{ background: 'transparent', border: 'none', color: t.accent, cursor: 'pointer', fontFamily: t.monoFont, fontSize: 11.5 }}>
                  Reset Diff ↺
                </button>
              )}
            </div>
          </div>
        )}

        {/* === NEW 11: NOTION (Interactive Slash Command Block Sheet) === */}
        {archetype === 'landing' && styleId === 'notion' && (
          <div style={{ padding: compact ? '24px 18px' : '38px 54px', maxWidth: 740, margin: '0 auto' }}>
            <div style={{ fontSize: 11.5, color: t.inkMuted, fontFamily: t.monoFont }}>AI Design Studio / RFC / Q4 Token Architecture</div>
            <h2 style={{ margin: '10px 0 8px', fontSize: compact ? 26 : 34, fontWeight: 700, letterSpacing: '-0.025em' }}>
              Q4 Design System &amp; Taste RFC
            </h2>
            <p style={{ margin: '0 0 22px', fontSize: 14, color: t.inkMuted, lineHeight: 1.65 }}>
              Calm white canvas with invisible chrome. Click any block type in the floating <code style={{ background: t.accentSoft, color: t.accent, padding: '1px 5px', borderRadius: 3 }}>/</code> menu below to preview live block switching:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '210px 1fr', gap: 18, alignItems: 'start' }}>
              <div style={{ borderRadius: 8, background: '#fff', border: `1px solid ${t.lineStrong}`, boxShadow: t.shadow, padding: 6 }}>
                <div style={{ padding: '4px 8px', fontSize: 10.5, color: t.inkMuted, fontFamily: t.monoFont }}>BASIC BLOCKS (/)</div>
                {([
                  ['callout', '/ Callout Note'],
                  ['table', '/ Token Matrix'],
                  ['code', '/ DESIGN.md Block'],
                ] as const).map(([id, lbl]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSlashBlock(id)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: 5,
                      border: 'none',
                      background: slashBlock === id ? t.surface : 'transparent',
                      color: slashBlock === id ? t.ink : t.inkMuted,
                      fontWeight: slashBlock === id ? 600 : 400,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div>
                {slashBlock === 'callout' && (
                  <div style={{ padding: '16px 18px', borderRadius: 6, background: t.surface, borderLeft: `3px solid ${t.accent}`, fontSize: 13.5, lineHeight: 1.65 }}>
                    <strong>Guiding Principle:</strong> Every new user should be able to start typing in 3 seconds; advanced database views stay tucked behind view switchers.
                  </div>
                )}
                {slashBlock === 'table' && (
                  <div style={{ borderRadius: 6, border: `1px solid ${t.lineStrong}`, overflow: 'hidden', fontSize: 12.5 }}>
                    {[['--bg', '#FFFFFF', 'Writing sheet'], ['--ink', '#37352F', 'Soft charcoal'], ['--accent', '#E16259', 'Muted coral']].map(([k, v, d], i) => (
                      <div key={k} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', padding: '9px 12px', borderBottom: i < 2 ? `1px solid ${t.line}` : 'none' }}>
                        <span style={{ fontFamily: t.monoFont }}>{k}</span>
                        <span style={{ fontFamily: t.monoFont, color: t.inkMuted }}>{v}</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                )}
                {slashBlock === 'code' && (
                  <pre style={{ margin: 0, padding: 14, borderRadius: 6, background: t.surface, fontFamily: t.monoFont, fontSize: 12, lineHeight: 1.6 }}>
                    {`# Anti-Goals\n- No modal popups on first load\n- No harsh #000000 body text`}
                  </pre>
                )}
              </div>
            </div>
          </div>
        )}

        {/* === NEW 12: FIGMA (Interactive Canvas + Right Property Inspector) === */}
        {archetype === 'landing' && styleId === 'figma' && (
          <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 224px', minHeight: 480 }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 36 }}>
              <div style={{ width: 280, padding: 20, borderRadius: figRadius, border: `1.5px solid ${t.accent}`, background: '#262626', position: 'relative' }}>
                <span style={{ position: 'absolute', top: -22, left: 0, fontSize: 11, fontFamily: t.monoFont, color: t.accent }}>Card / Interactive</span>
                <span style={{ position: 'absolute', bottom: -24, left: '50%', transform: 'translateX(-50%)', fontSize: 10.5, fontFamily: t.monoFont, padding: '2px 7px', borderRadius: 3, background: t.accent, color: '#fff' }}>
                  280 × 156 · R {figRadius}
                </span>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Auto Layout Component</div>
                <div style={{ fontSize: 12.5, color: t.inkMuted, marginTop: 6, lineHeight: 1.55 }}>
                  Adjust Corner Radius in the right inspector to inspect live geometry updates.
                </div>
                <div style={{ marginTop: 14, display: 'inline-block', padding: '6px 12px', borderRadius: Math.max(2, figRadius - 2), background: t.accent, color: '#fff', fontSize: 12, fontWeight: 500 }}>
                  Primary Action
                </div>
              </div>
            </div>

            <aside style={{ background: t.surface, borderLeft: compact ? 'none' : `1px solid ${t.line}`, borderTop: compact ? `1px solid ${t.line}` : 'none', padding: 16, fontFamily: t.monoFont, fontSize: 11.5, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ color: t.inkMuted, fontSize: 10.5 }}>INSPECTOR · DESIGN</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <div style={{ padding: '6px 8px', background: t.bg, borderRadius: 4 }}>W 280</div>
                <div style={{ padding: '6px 8px', background: t.bg, borderRadius: 4 }}>H 156</div>
              </div>
              <div>
                <div style={{ color: t.inkMuted, fontSize: 10.5, marginBottom: 6 }}>CORNER RADIUS</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5 }}>
                  {[0, 4, 8, 16].map((r) => (
                    <button key={r} type="button" onClick={() => setFigRadius(r)} style={{ padding: '5px 0', borderRadius: 4, border: `1px solid ${figRadius === r ? t.accent : t.lineStrong}`, background: figRadius === r ? t.accentSoft : t.bg, color: t.ink, fontFamily: t.monoFont, fontSize: 11, cursor: 'pointer' }}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ paddingTop: 12, borderTop: `1px solid ${t.line}` }}>
                <div style={{ color: t.inkMuted, fontSize: 10.5, marginBottom: 6 }}>SELECTION COLOR</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 14, height: 14, borderRadius: 3, background: t.accent }} />
                  <span>0D99FF · 100%</span>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* === ARCHETYPE 02: DASHBOARD === */}
        {archetype === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '195px minmax(0, 1fr)', minHeight: 480 }}>
            {!compact && (
              <aside style={{ borderRight: `1px solid ${t.line}`, background: t.surface, padding: '18px 14px' }}>
                <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted, marginBottom: 14 }}>{spec.shortName.toUpperCase()} OPS</div>
                {['总览指标', '工作流队列', '实时日志', '配额账单', '权限策略'].map((nav, i) => (
                  <div key={nav} style={{ padding: '8px 10px', borderRadius: t.btnRadius, fontSize: 12.5, fontWeight: i === 0 ? 600 : 400, background: i === 0 ? t.accentSoft : 'transparent', color: i === 0 ? t.ink : t.inkMuted }}>
                    {nav}
                  </div>
                ))}
              </aside>
            )}

            <div style={{ padding: compact ? '18px 16px' : '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h3 style={{ margin: 0, fontFamily: t.headingFont, fontSize: 20, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>生产集群实时遥测</h3>
                <div style={{ display: 'flex', gap: 6 }}>
                  {([['all', '全部'], ['active', '正常'], ['warn', '告警']] as const).map(([k, lbl]) => (
                    <button key={k} type="button" onClick={() => setDashFilter(k)} style={{ padding: '5px 10px', borderRadius: t.btnRadius, border: `1px solid ${dashFilter === k ? t.accent : t.lineStrong}`, background: dashFilter === k ? t.accent : t.surface, color: dashFilter === k ? t.accentInk : t.ink, fontSize: 12, cursor: 'pointer' }}>
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: compact ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)', gap: 10 }}>
                {[
                  ['24h 请求量', '1,482,910', '+14.2%', true],
                  ['P95 延迟', '38 ms', '-9.4%', true],
                  ['缓存命中', '91.4%', '+3.1%', true],
                  ['异常重试', '0.18%', '+0.06%', false],
                ].map(([lbl, val, d, good]) => (
                  <div key={lbl as string} style={{ padding: 14, borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, boxShadow: t.shadow }}>
                    <div style={{ fontSize: 11, color: t.inkMuted, textTransform: labelTransform, fontFamily: t.uppercaseLabels ? t.monoFont : t.bodyFont }}>{lbl as string}</div>
                    <div style={{ marginTop: 6, fontSize: 19, fontWeight: 600, fontFamily: t.monoFont, fontVariantNumeric: 'tabular-nums' }}>{val as string}</div>
                    <div style={{ marginTop: 3, fontSize: 11, fontFamily: t.monoFont, color: good ? t.positive : t.negative }}>{d as string}</div>
                  </div>
                ))}
              </div>

              <div style={{ borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, overflow: 'hidden' }}>
                {filteredRows.map((row, idx) => (
                  <div key={row.id} style={{ display: 'grid', gridTemplateColumns: compact ? '1fr auto' : '82px 1.5fr 1fr 80px 80px', padding: '11px 14px', borderBottom: idx < filteredRows.length - 1 ? `1px solid ${t.line}` : 'none', alignItems: 'center', fontSize: 12.5 }}>
                    {!compact && <span style={{ fontFamily: t.monoFont, color: t.inkMuted }}>{row.id}</span>}
                    <span style={{ fontWeight: 500 }}>{row.name}</span>
                    {!compact && <span style={{ fontFamily: t.monoFont, fontSize: 11.5, color: t.inkMuted }}>{row.region}</span>}
                    {!compact && <span style={{ fontFamily: t.monoFont, textAlign: 'right' }}>{row.latency}</span>}
                    <span style={{ textAlign: 'right', fontFamily: t.monoFont, fontSize: 11, color: row.status === 'active' ? t.positive : t.negative }}>
                      {row.status === 'active' ? 'HEALTHY' : 'RETRY'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === ARCHETYPE 03: PRICING === */}
        {archetype === 'pricing' && (
          <div style={{ padding: compact ? '26px 18px' : '38px 36px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
              <div>
                <h2 style={{ margin: 0, fontFamily: t.headingFont, fontSize: compact ? 24 : 30, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>三档透明方案</h2>
                <p style={{ margin: '6px 0 0', fontSize: 13.5, color: t.inkMuted }}>只高亮 1 档推荐方案，每档保留 3 条决定性差异。</p>
              </div>
              <div style={{ display: 'inline-flex', padding: 3, borderRadius: t.btnRadius, background: t.surfaceAlt, border: `1px solid ${t.line}` }}>
                <button type="button" onClick={() => setAnnualBilling(false)} style={{ padding: '6px 12px', borderRadius: t.btnRadius, border: 'none', background: !annualBilling ? t.surface : 'transparent', color: t.ink, fontSize: 12, cursor: 'pointer' }}>按月</button>
                <button type="button" onClick={() => setAnnualBilling(true)} style={{ padding: '6px 12px', borderRadius: t.btnRadius, border: 'none', background: annualBilling ? t.accent : 'transparent', color: annualBilling ? t.accentInk : t.inkMuted, fontSize: 12, cursor: 'pointer' }}>按年 · 省 20%</button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : 'repeat(3, 1fr)', gap: 14 }}>
              {[
                { tier: 'STARTER', price: '$0', desc: '个人实验与静态站导出', rec: false, items: ['无限静态导出', '基础令牌集', '社区支持'] },
                { tier: 'STUDIO', price: annualBilling ? '$39' : '$49', desc: '团队设计系统与 AI 协作', rec: true, items: ['无限成员分支', 'CI 令牌同步', 'SSO 与 90 天审计'] },
                { tier: 'ENTERPRISE', price: '定制', desc: '私有化与多业务线治理', rec: false, items: ['内网离线部署', '99.99% SLA', '专属架构支持'] },
              ].map((p) => (
                <div key={p.tier} style={{ padding: 20, borderRadius: t.radius, background: t.surface, border: p.rec ? `1.5px solid ${t.accent}` : `1px solid ${t.line}`, boxShadow: p.rec ? t.shadow : 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
                  <div>
                    <div style={{ fontFamily: t.monoFont, fontSize: 11, color: p.rec ? t.accent : t.inkMuted }}>{p.tier}</div>
                    <div style={{ fontFamily: t.headingFont, fontSize: 30, fontWeight: t.headingWeight, marginTop: 8 }}>{p.price}</div>
                    <div style={{ fontSize: 12.5, color: t.inkMuted, marginTop: 4 }}>{p.desc}</div>
                    <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${t.line}`, display: 'flex', flexDirection: 'column', gap: 7, fontSize: 12.5 }}>
                      {p.items.map((it) => <div key={it}>· {it}</div>)}
                    </div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '9px', borderRadius: t.btnRadius, background: p.rec ? t.accent : t.surfaceAlt, color: p.rec ? t.accentInk : t.ink, fontSize: 12.5, fontWeight: 500 }}>
                    {p.rec ? '升级至 Studio' : '选择方案'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === ARCHETYPE 04: DOCS === */}
        {archetype === 'docs' && (
          <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '185px minmax(0, 1fr)', minHeight: 480 }}>
            {!compact && (
              <aside style={{ borderRight: `1px solid ${t.line}`, padding: '20px 14px', background: t.surface, fontSize: 12.5, color: t.inkMuted }}>
                <div style={{ fontFamily: t.monoFont, fontSize: 10.5, marginBottom: 10 }}>DOCS</div>
                {['01 令牌分层', '02 语义命名', '03 接口沙盒', '04 对比度门禁'].map((d, i) => (
                  <div key={d} style={{ padding: '7px 8px', color: i === 2 ? t.accent : t.inkMuted, fontWeight: i === 2 ? 600 : 400 }}>{d}</div>
                ))}
              </aside>
            )}
            <article style={{ padding: compact ? '22px 18px' : '30px 36px', maxWidth: '64ch' }}>
              <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.accent }}>GUIDE 03 · DESIGN TOKENS</div>
              <h2 style={{ margin: '8px 0 12px', fontFamily: t.headingFont, fontSize: 26, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>
                用语义令牌统一人类设计稿与 AI 代码
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.78, color: t.inkMuted, margin: '0 0 18px' }}>
                正文严格保持 60–68ch 阅读宽度。组件只引用语义变量，将色彩、圆角与字阶映射交给底层唯一真相源。
              </p>
              <div style={{ borderRadius: t.radius, border: `1px solid ${t.lineStrong}`, background: t.surface, overflow: 'hidden' }}>
                <div style={{ display: 'flex', gap: 6, padding: '8px 12px', background: t.surfaceAlt, borderBottom: `1px solid ${t.line}` }}>
                  <button type="button" onClick={() => setApiTab('request')} style={{ padding: '4px 10px', borderRadius: t.btnRadius, border: 'none', background: apiTab === 'request' ? t.accent : 'transparent', color: apiTab === 'request' ? t.accentInk : t.inkMuted, fontSize: 11.5, fontFamily: t.monoFont, cursor: 'pointer' }}>Request</button>
                  <button type="button" onClick={() => setApiTab('response')} style={{ padding: '4px 10px', borderRadius: t.btnRadius, border: 'none', background: apiTab === 'response' ? t.accent : 'transparent', color: apiTab === 'response' ? t.accentInk : t.inkMuted, fontSize: 11.5, fontFamily: t.monoFont, cursor: 'pointer' }}>200 OK</button>
                </div>
                <pre style={{ margin: 0, padding: 14, fontFamily: t.monoFont, fontSize: 12, lineHeight: 1.6, overflowX: 'auto' }}>
                  {apiTab === 'request'
                    ? `{\n  "style": "${spec.id}",\n  "surface": "${t.surface}",\n  "accent": "${t.accent}",\n  "radius": "${t.radius}"\n}`
                    : `{\n  "status": "passed",\n  "contrast": "11.4:1",\n  "slopViolations": 0\n}`}
                </pre>
              </div>
            </article>
          </div>
        )}

        {/* === ARCHETYPE 05: SETTINGS === */}
        {archetype === 'settings' && (
          <div style={{ padding: compact ? '22px 18px' : '30px 38px', maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ margin: 0, fontFamily: t.headingFont, fontSize: 22, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>
              工作区偏好与防误触边界
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {([['fast', '探索草图'], ['balanced', '标准平衡'], ['strict', '严格零容忍']] as const).map(([k, lbl]) => (
                <button key={k} type="button" onClick={() => setRouteMode(k)} style={{ padding: '9px', borderRadius: t.btnRadius, border: `1px solid ${routeMode === k ? t.accent : t.lineStrong}`, background: routeMode === k ? t.accentSoft : t.surface, color: t.ink, fontSize: 12.5, cursor: 'pointer' }}>
                  {lbl}
                </button>
              ))}
            </div>

            <div style={{ borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, overflow: 'hidden' }}>
              {[
                ['本地乐观更新（50ms 即时响应）', optUpdate, () => setOptUpdate((v) => !v)],
                ['显示等宽键盘快捷键胶囊', kbdMode, () => setKbdMode((v) => !v)],
                ['保留 90 天令牌变更 Diff 审计', auditLog, () => setAuditLog((v) => !v)],
              ].map(([lbl, val, fn], idx) => (
                <div key={lbl as string} style={{ padding: '13px 16px', borderBottom: idx < 2 ? `1px solid ${t.line}` : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                  <span>{lbl as string}</span>
                  <button type="button" onClick={fn as () => void} style={{ width: 40, height: 22, borderRadius: 999, border: `1px solid ${val ? t.accent : t.lineStrong}`, background: val ? t.accent : t.surfaceAlt, position: 'relative', cursor: 'pointer' }}>
                    <span style={{ position: 'absolute', top: 2, left: val ? 19 : 2, width: 16, height: 16, borderRadius: '50%', background: val ? t.accentInk : t.inkMuted }} />
                  </button>
                </div>
              ))}
            </div>

            <div style={{ padding: '14px 16px', borderRadius: t.radius, border: `1px solid ${t.negative}55`, background: `${t.negative}0d`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ fontSize: 12.5, color: t.negative, fontWeight: 600 }}>删除当前工作区（清空 14 个分支，不可逆）</div>
              <span style={{ padding: '6px 12px', borderRadius: t.btnRadius, border: `1px solid ${t.negative}`, color: t.negative, fontSize: 12 }}>归档并删除</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
