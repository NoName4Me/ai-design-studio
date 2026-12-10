import React, { useState } from 'react';
import {
  STYLE_DEMO_MAP,
  type PageArchetypeId,
  type StyleDemoId,
  type StyleDemoSpec,
} from '../data/styleDemos';

/* ============================================================================
   1. MINI SPECIMEN CANVAS (Rendered inside every /vault gallery grid card)
   Visually distinct per style AND reactive to the selected page archetype!
   ============================================================================ */

export function MiniSpecimenCanvas({
  styleId,
  archetype,
}: {
  styleId: StyleDemoId;
  archetype: PageArchetypeId;
}) {
  const spec = STYLE_DEMO_MAP[styleId];
  const t = spec.tokens;

  return (
    <div
      style={{
        position: 'relative',
        height: 168,
        background: t.bg,
        backgroundImage: t.heroGlow !== 'none' ? t.heroGlow : undefined,
        color: t.ink,
        fontFamily: t.bodyFont,
        overflow: 'hidden',
        borderBottom: `1px solid ${t.line}`,
        userSelect: 'none',
      }}
    >
      {/* Subtle architectural crosshairs for Vercel Geist */}
      {t.showCrosshairs && (
        <>
          <span style={{ position: 'absolute', top: 6, left: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
          <span style={{ position: 'absolute', top: 6, right: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
          <span style={{ position: 'absolute', bottom: 4, left: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
          <span style={{ position: 'absolute', bottom: 4, right: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
        </>
      )}

      {/* === LANDING ARCHETYPE: BESPOKE MINI COMPOSITION PER STYLE === */}
      {archetype === 'landing' && styleId === 'linear' && (
        <div style={{ padding: '14px 16px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 10, fontFamily: t.monoFont, color: t.inkMuted }}>CYCLE 14 · ACTIVE</span>
            <span style={{ fontSize: 9.5, fontFamily: t.monoFont, padding: '1px 5px', borderRadius: 4, border: `1px solid ${t.lineStrong}`, color: t.inkMuted }}>⌘K</span>
          </div>
          <div style={{ fontFamily: t.headingFont, fontSize: 15, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
            Purpose-built for modern product teams
          </div>
          <div style={{ borderRadius: 6, border: `1px solid ${t.line}`, background: t.surface, overflow: 'hidden' }}>
            {[
              ['ENG-204', 'Refactor token compiler', 'In Progress', t.accent],
              ['ENG-209', 'Keyboard focus ring polish', 'Done', t.positive],
              ['ENG-214', 'Zero-flicker dark switch', 'Todo', t.inkMuted],
            ].map(([id, title, st, col], i) => (
              <div
                key={id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 8px',
                  fontSize: 9.5,
                  borderBottom: i < 2 ? `1px solid ${t.line}` : 'none',
                }}
              >
                <span style={{ display: 'flex', gap: 6, alignItems: 'center', minWidth: 0 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: col, flexShrink: 0 }} />
                  <span style={{ fontFamily: t.monoFont, color: t.inkMuted }}>{id}</span>
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</span>
                </span>
                <span style={{ fontSize: 8.5, fontFamily: t.monoFont, color: t.inkMuted, flexShrink: 0 }}>{st}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {archetype === 'landing' && styleId === 'stripe' && (
        <div style={{ padding: '14px 16px', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 12, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: t.headingFont, fontSize: 15, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.18, color: t.ink }}>
              Financial infrastructure to grow
            </div>
            <div style={{ marginTop: 10, display: 'inline-block', padding: '4px 10px', borderRadius: 999, background: t.accent, color: t.accentInk, fontSize: 9.5, fontWeight: 600 }}>
              Start now →
            </div>
          </div>
          <div style={{ background: t.surface, borderRadius: 10, padding: 10, boxShadow: t.shadow, border: `1px solid ${t.line}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: t.inkMuted }}>
              <span>Studio Annual</span>
              <strong style={{ color: t.ink, fontFamily: t.monoFont }}>$468.00</strong>
            </div>
            <div style={{ marginTop: 8, padding: '5px 7px', borderRadius: 5, border: `1px solid ${t.lineStrong}`, fontFamily: t.monoFont, fontSize: 9.5, color: t.ink }}>
              4242 •••• •••• 4242
            </div>
            <div style={{ marginTop: 6, padding: '5px 0', textAlign: 'center', borderRadius: 5, background: t.ink, color: '#fff', fontSize: 9.5, fontWeight: 600 }}>
              Pay $468.00
            </div>
          </div>
        </div>
      )}

      {archetype === 'landing' && styleId === 'vercel' && (
        <div style={{ padding: '16px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ border: `1px solid ${t.line}`, background: t.surface, padding: '14px 14px 12px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontFamily: t.headingFont, fontSize: 16, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.15 }}>
              Build and deploy on the AI Cloud.
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <span style={{ padding: '4px 10px', borderRadius: 999, background: '#000', color: '#fff', fontSize: 9.5, fontWeight: 500 }}>▲ Start Deploying</span>
              <span style={{ padding: '4px 10px', borderRadius: 999, border: `1px solid ${t.lineStrong}`, fontSize: 9.5 }}>Get a Demo</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: `1px solid ${t.line}`, fontFamily: t.monoFont, fontSize: 9, color: t.inkMuted }}>
              <span>edge-hnd1 · ready</span>
              <span style={{ color: t.positive }}>24ms</span>
            </div>
          </div>
        </div>
      )}

      {archetype === 'landing' && styleId === 'aesop' && (
        <div style={{ padding: '16px 18px', height: '100%', display: 'grid', gridTemplateColumns: '1.25fr 0.75fr', gap: 14, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 9, letterSpacing: '0.12em', color: t.inkMuted }}>FORMULATION 04</span>
            <div style={{ fontFamily: t.headingFont, fontSize: 16, fontWeight: 400, lineHeight: 1.28, color: t.ink }}>
              A quiet study in cedar, vetiver, and restraint.
            </div>
            <div>
              <span style={{ display: 'inline-block', padding: '5px 10px', border: `1px solid ${t.lineStrong}`, fontSize: 9.5, color: t.ink }}>
                Explore formulation →
              </span>
            </div>
          </div>
          {/* Minimalist architectural apothecary bottle silhouette */}
          <div style={{ height: '100%', background: t.surfaceAlt, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${t.line}` }}>
            <svg width="46" height="92" viewBox="0 0 46 92" fill="none">
              <rect x="17" y="4" width="12" height="10" fill="#2b2723" />
              <rect x="15" y="14" width="16" height="6" fill="#3a332d" />
              <path d="M11 26C11 22 14 20 18 20H28C32 20 35 22 35 26V84H11V26Z" fill="#70492a" />
              <rect x="11" y="38" width="24" height="32" fill="#f5f1e4" />
              <line x1="15" y1="45" x2="31" y2="45" stroke="#333" strokeWidth="1.2" />
              <line x1="15" y1="51" x2="27" y2="51" stroke="#333" strokeWidth="0.8" strokeOpacity="0.5" />
              <line x1="15" y1="56" x2="29" y2="56" stroke="#333" strokeWidth="0.8" strokeOpacity="0.5" />
            </svg>
          </div>
        </div>
      )}

      {archetype === 'landing' && styleId === 'teenage' && (
        <div style={{ padding: '14px 16px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: t.monoFont, fontSize: 9.5 }}>
            <span>FIELD SYSTEM · OP-XY</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.accent }} />
              <span>124 BPM</span>
            </span>
          </div>
          {/* Recessed OLED + 4 rotary encoders */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 10, alignItems: 'center' }}>
            <div style={{ background: '#141414', color: '#f5f5f2', padding: '10px', borderRadius: 3, fontFamily: t.monoFont }}>
              <div style={{ fontSize: 8.5, color: '#888' }}>SYNTH ENGINE</div>
              <svg width="100%" height="26" viewBox="0 0 110 26" style={{ marginTop: 4 }}>
                <polyline fill="none" stroke="#ff4d00" strokeWidth="1.5" points="0,14 14,14 22,4 32,22 44,10 56,18 68,6 82,20 94,14 110,14" />
              </svg>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, justifyItems: 'center' }}>
              {[t.accent, '#3b82f6', '#737373', '#141414'].map((c, idx) => (
                <div
                  key={idx}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: t.surface,
                    border: `1.5px solid ${t.lineStrong}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: c }} />
                </div>
              ))}
            </div>
          </div>
          {/* Tactile hardware keys */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5 }}>
            {['REC', 'PLAY', '01', '02', '03', 'FX'].map((k, i) => (
              <div
                key={k}
                style={{
                  padding: '5px 0',
                  textAlign: 'center',
                  fontFamily: t.monoFont,
                  fontSize: 8.5,
                  borderRadius: 2,
                  background: i === 0 ? t.accent : t.surface,
                  color: i === 0 ? '#fff' : t.ink,
                  border: `1px solid ${t.lineStrong}`,
                }}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
      )}

      {archetype === 'landing' && styleId === 'editorial' && (
        <div style={{ padding: '15px 18px', height: '100%', display: 'grid', gridTemplateColumns: '1.35fr 0.65fr', gap: 14, alignItems: 'stretch' }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: t.monoFont, fontSize: 9, color: t.accent, letterSpacing: '0.1em' }}>ISSUE 14 · ESSAY</span>
            <div style={{ fontFamily: t.headingFont, fontSize: 16.5, fontWeight: 600, lineHeight: 1.22 }}>
              The Architecture of Calm Software
            </div>
            <div style={{ fontSize: 9.5, color: t.inkMuted, borderTop: `1px solid ${t.line}`, paddingTop: 6 }}>
              12 min read · Print &amp; Web Edition
            </div>
          </div>
          <div style={{ background: '#1f1d1a', color: '#f7f5f0', padding: '10px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: `3px solid ${t.accent}` }}>
            <span style={{ fontFamily: t.monoFont, fontSize: 7.5, opacity: 0.7 }}>PRESS</span>
            <div style={{ fontFamily: t.headingFont, fontSize: 11, lineHeight: 1.2 }}>Craft &amp; Systems</div>
            <span style={{ width: 14, height: 2, background: t.accent }} />
          </div>
        </div>
      )}

      {archetype === 'landing' && styleId === 'raycast' && (
        <div style={{ padding: '14px 16px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '100%', borderRadius: 10, background: t.surface, border: `1px solid ${t.lineStrong}`, boxShadow: t.shadow, overflow: 'hidden' }}>
            <div style={{ padding: '8px 10px', borderBottom: `1px solid ${t.line}`, display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: t.inkMuted }}>
              <span>Search commands, scripts, tokens...</span>
              <span style={{ fontFamily: t.monoFont, fontSize: 9, color: t.accent }}>ESC</span>
            </div>
            {[
              ['Deploy Production', '⌘↵', true],
              ['Copy W3C Tokens JSON', '⌘C', false],
              ['Open X-Ray Inspector', '⌘X', false],
            ].map(([cmd, key, active]) => (
              <div
                key={cmd as string}
                style={{
                  padding: '6px 10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 10,
                  background: active ? t.accentSoft : 'transparent',
                  color: active ? t.ink : t.inkMuted,
                }}
              >
                <span>{cmd as string}</span>
                <span style={{ fontFamily: t.monoFont, fontSize: 9 }}>{key as string}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {archetype === 'landing' && styleId === 'tradingview' && (
        <div style={{ padding: '12px 14px', height: '100%', display: 'grid', gridTemplateColumns: '1.35fr 0.85fr', gap: 10 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: `1px solid ${t.line}`, background: t.surface, padding: 8, borderRadius: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: t.monoFont, fontSize: 9.5 }}>
              <span>NVDA · 15m</span>
              <span style={{ color: t.positive }}>142.84 +2.41%</span>
            </div>
            <svg width="100%" height="84" viewBox="0 0 140 84">
              {[18, 42, 66].map((y) => (
                <line key={y} x1="0" y1={y} x2="140" y2={y} stroke="#2a2e39" strokeWidth="1" />
              ))}
              {/* Clean candlesticks */}
              {[
                [14, 52, 68, true],
                [28, 44, 58, true],
                [42, 48, 60, false],
                [56, 36, 52, true],
                [70, 30, 44, true],
                [84, 34, 46, false],
                [98, 22, 38, true],
                [112, 18, 30, true],
                [126, 12, 24, true],
              ].map(([x, top, bot, up], i) => (
                <g key={i}>
                  <line x1={x as number} y1={(top as number) - 5} x2={x as number} y2={(bot as number) + 5} stroke={up ? t.positive : t.negative} strokeWidth="1" />
                  <rect x={(x as number) - 3} y={top as number} width="6" height={(bot as number) - (top as number)} fill={up ? t.positive : t.negative} />
                </g>
              ))}
            </svg>
          </div>
          <div style={{ border: `1px solid ${t.line}`, background: t.surface, padding: 7, borderRadius: 4, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: t.monoFont, fontSize: 9 }}>
            {[
              ['NVDA', '142.84', '+2.4%', true],
              ['AAPL', '231.10', '+0.6%', true],
              ['MSFT', '418.22', '-0.4%', false],
              ['BTC', '96,410', '+3.1%', true],
            ].map(([sym, px, d, up]) => (
              <div key={sym as string} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 3, borderBottom: `1px solid ${t.line}` }}>
                <span>{sym as string}</span>
                <span style={{ color: up ? t.positive : t.negative }}>{d as string}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* === OTHER 4 ARCHETYPES IN THE GALLERY GRID (Instant Side-by-Side Comparison!) === */}
      {archetype === 'dashboard' && (
        <div style={{ padding: '12px 14px', height: '100%', display: 'grid', gridTemplateColumns: '48px 1fr', gap: 10 }}>
          <div style={{ background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.radius, padding: 6, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ height: 6, width: '70%', borderRadius: 2, background: t.accent }} />
            <div style={{ height: 4, width: '90%', borderRadius: 2, background: t.lineStrong }} />
            <div style={{ height: 4, width: '65%', borderRadius: 2, background: t.line }} />
            <div style={{ height: 4, width: '80%', borderRadius: 2, background: t.line }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {[['1.48M', '+14%', true], ['38ms', '-9%', true], ['0.18%', '+0.1%', false]].map(([v, d, good], i) => (
                <div key={i} style={{ padding: '6px 7px', background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.radius }}>
                  <div style={{ fontFamily: t.monoFont, fontSize: 10.5, fontWeight: 600 }}>{v as string}</div>
                  <div style={{ fontFamily: t.monoFont, fontSize: 8.5, color: good ? t.positive : t.negative }}>{d as string}</div>
                </div>
              ))}
            </div>
            <div style={{ flex: 1, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.radius, padding: '6px 8px', display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
              {[
                ['WF-409 · Token Sync', '38ms', t.positive],
                ['WF-418 · Webhook Retry', '420ms', t.negative],
                ['WF-421 · Registry Build', '52ms', t.positive],
              ].map(([n, ms, col]) => (
                <div key={n as string} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, fontFamily: t.monoFont }}>
                  <span style={{ color: t.inkMuted }}>{n as string}</span>
                  <span style={{ color: col as string }}>{ms as string}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {archetype === 'pricing' && (
        <div style={{ padding: '14px', height: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, alignItems: 'stretch' }}>
          {[
            ['Starter', '$0', false],
            ['Studio', '$39', true],
            ['Scale', 'Custom', false],
          ].map(([tier, px, rec]) => (
            <div
              key={tier as string}
              style={{
                padding: '10px 8px',
                background: t.surface,
                borderRadius: t.radius,
                border: rec ? `1.5px solid ${t.accent}` : `1px solid ${t.line}`,
                boxShadow: rec ? t.shadow : 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: t.monoFont, fontSize: 8.5, color: rec ? t.accent : t.inkMuted }}>{(tier as string).toUpperCase()}</div>
                <div style={{ fontFamily: t.headingFont, fontSize: 16, fontWeight: t.headingWeight, marginTop: 4 }}>{px as string}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ height: 3, width: '85%', background: t.lineStrong }} />
                <div style={{ height: 3, width: '65%', background: t.line }} />
              </div>
              <div style={{ padding: '4px 0', textAlign: 'center', borderRadius: t.btnRadius, background: rec ? t.accent : t.surfaceAlt, color: rec ? t.accentInk : t.ink, fontSize: 8.5, fontWeight: 500 }}>
                Select
              </div>
            </div>
          ))}
        </div>
      )}

      {archetype === 'docs' && (
        <div style={{ padding: '12px 14px', height: '100%', display: 'grid', gridTemplateColumns: '56px 1fr', gap: 12 }}>
          <div style={{ borderRight: `1px solid ${t.line}`, paddingRight: 8, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 8.5, color: t.inkMuted }}>
            <span>01 Intro</span>
            <span style={{ color: t.accent, fontWeight: 600 }}>02 Tokens</span>
            <span>03 API</span>
            <span>04 Audit</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: t.headingFont, fontSize: 13.5, fontWeight: t.headingWeight, lineHeight: 1.2 }}>
                Semantic Token Architecture
              </div>
              <div style={{ marginTop: 5, fontSize: 9, color: t.inkMuted, lineHeight: 1.45 }}>
                Keep reading measure within 62ch and separate primitive values from semantic intent.
              </div>
            </div>
            <div style={{ padding: '7px 9px', borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, fontFamily: t.monoFont, fontSize: 8.5, color: t.ink }}>
              {`{ "surface": "${t.surface}", "accent": "${t.accent}" }`}
            </div>
          </div>
        </div>
      )}

      {archetype === 'settings' && (
        <div style={{ padding: '14px 16px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: t.headingFont, fontSize: 13, fontWeight: t.headingWeight }}>Workspace Preferences</div>
          <div style={{ borderRadius: t.radius, background: t.surface, border: `1px solid ${t.line}`, overflow: 'hidden' }}>
            {[
              ['Optimistic UI (50ms)', true],
              ['Keyboard Shortcuts', true],
              ['Audit Trail (90d)', false],
            ].map(([label, on], i) => (
              <div
                key={label as string}
                style={{
                  padding: '7px 10px',
                  borderBottom: i < 2 ? `1px solid ${t.line}` : 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 9.5,
                }}
              >
                <span>{label as string}</span>
                <span style={{ width: 22, height: 12, borderRadius: 999, background: on ? t.accent : t.surfaceAlt, border: `1px solid ${on ? t.accent : t.lineStrong}`, position: 'relative', display: 'inline-block' }}>
                  <span style={{ position: 'absolute', top: 1, left: on ? 10 : 1, width: 8, height: 8, borderRadius: '50%', background: on ? t.accentInk : t.inkMuted }} />
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 9, color: t.negative, padding: '5px 8px', borderRadius: t.radius, border: `1px solid ${t.negative}55` }}>
            <span>Delete Workspace (Irreversible)</span>
            <span style={{ fontFamily: t.monoFont }}>GUARDED</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   2. FULL-SIZE INTERACTIVE STYLE REPLICA (Inside the Detail Inspector)
   Bespoke, non-slop architecture for each style × 5 web page archetypes!
   ============================================================================ */

const DASHBOARD_ROWS = [
  { id: 'WF-409', name: 'Checkout Token Sync', region: 'ap-northeast-1', latency: '38ms', delta: '-12%', status: 'active' as const },
  { id: 'WF-412', name: 'Agent Diff Evaluator', region: 'us-west-2', latency: '114ms', delta: '+4%', status: 'active' as const },
  { id: 'WF-418', name: 'Billing Webhook Retry', region: 'eu-central-1', latency: '420ms', delta: '+28%', status: 'warn' as const },
  { id: 'WF-421', name: 'Design Registry Build', region: 'ap-northeast-1', latency: '52ms', delta: '-8%', status: 'active' as const },
];

export function FullStyleReplica({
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

  // Local interactive states
  const [dashFilter, setDashFilter] = useState<'all' | 'active' | 'warn'>('all');
  const [annualBilling, setAnnualBilling] = useState(true);
  const [apiTab, setApiTab] = useState<'request' | 'response'>('request');
  const [optUpdate, setOptUpdate] = useState(true);
  const [kbdMode, setKbdMode] = useState(true);
  const [auditLog, setAuditLog] = useState(false);
  const [routeMode, setRouteMode] = useState<'fast' | 'balanced' | 'strict'>('balanced');
  const [rayQuery, setRayQuery] = useState('');
  const [activeKey, setActiveKey] = useState('PLAY');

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
      {/* Minimal Browser Chrome */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '9px 14px',
          background: t.isDark ? '#08090b' : '#ebe9e3',
          borderBottom: `1px solid ${t.line}`,
          color: t.isDark ? '#8a8f98' : '#57534e',
          fontSize: 11,
          fontFamily: t.monoFont,
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.isDark ? '#2a2d35' : '#cbc8bf' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.isDark ? '#2a2d35' : '#cbc8bf' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.isDark ? '#2a2d35' : '#cbc8bf' }} />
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
          minHeight: 500,
          position: 'relative',
        }}
      >
        {/* ================================================================
            BESPOKE LANDING PAGES (8 GENUINELY DIFFERENT ARCHITECTURES)
            ================================================================ */}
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

            <div style={{ marginTop: 34, maxWidth: 660 }}>
              <h2 style={{ margin: 0, fontSize: compact ? 28 : 40, fontWeight: 600, letterSpacing: '-0.035em', lineHeight: 1.1 }}>
                Linear is a purpose-built tool for planning and building products
              </h2>
              <p style={{ marginTop: 14, fontSize: 14.5, color: t.inkMuted, lineHeight: 1.6, maxWidth: '50ch' }}>
                Meet the system for modern software development. Streamline issues, projects, and product roadmaps with 50ms local-first speed.
              </p>
            </div>

            {/* Real Linear Issue List Surface (NOT 3 generic marketing cards!) */}
            <div style={{ marginTop: 30, borderRadius: 10, border: `1px solid ${t.lineStrong}`, background: t.surface, overflow: 'hidden', boxShadow: t.shadow }}>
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
                <div
                  key={id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: compact ? '1fr auto' : '84px 1fr 100px 76px',
                    gap: 12,
                    alignItems: 'center',
                    padding: '11px 16px',
                    borderBottom: idx < 3 ? `1px solid ${t.line}` : 'none',
                    fontSize: 13,
                  }}
                >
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

              {/* Authentic Interactive Stripe Checkout Elevation Card */}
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

        {archetype === 'landing' && styleId === 'vercel' && (
          <div style={{ padding: compact ? '20px 16px' : '32px 36px' }}>
            <div style={{ border: `1px solid ${t.line}`, background: t.surface, position: 'relative' }}>
              <span style={{ position: 'absolute', top: -9, left: -5, fontFamily: t.monoFont, fontSize: 14, color: t.lineStrong }}>+</span>
              <span style={{ position: 'absolute', top: -9, right: -5, fontFamily: t.monoFont, fontSize: 14, color: t.lineStrong }}>+</span>

              {/* Architectural Hero Cell */}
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

              {/* Exposed 2-Column Structural Grid (Zero gaps, pure hairline dividers) */}
              <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr' }}>
                <div style={{ padding: 26, borderRight: compact ? 'none' : `1px solid ${t.line}`, borderBottom: compact ? `1px solid ${t.line}` : 'none' }}>
                  <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted }}>GIT-CONNECTED DEPLOYS</div>
                  <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.025em', marginTop: 8 }}>From localhost to https, in seconds.</div>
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

              {/* Serene Museum-Frame Product Plate */}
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

        {archetype === 'landing' && styleId === 'teenage' && (
          <div style={{ padding: compact ? '22px 16px' : '34px 40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 16, borderBottom: `1px solid ${t.lineStrong}`, fontFamily: t.monoFont, fontSize: 11.5 }}>
              <span>TEENAGE ENGINEERING · FIELD SYSTEM</span>
              <span>MODEL OP-XY / REV 04</span>
            </div>

            <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.15fr 0.85fr', gap: 24, alignItems: 'stretch' }}>
              {/* Hardware Console Module */}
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

                {/* 4 Color-Coded Hardware Rotary Encoders */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, textAlign: 'center' }}>
                  {[
                    ['CUTOFF', '#ff4d00'],
                    ['RESO', '#2563eb'],
                    ['DRIVE', '#737373'],
                    ['MIX', '#141414'],
                  ].map(([lbl, color]) => (
                    <div key={lbl} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 46, height: 46, borderRadius: '50%', background: t.bg, border: `1.5px solid ${t.lineStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
                      </div>
                      <span style={{ fontFamily: t.monoFont, fontSize: 10, color: t.inkMuted }}>{lbl}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Tactile Keys */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                  {['REC', 'PLAY', 'STEP', 'SHIFT'].map((k) => {
                    const on = activeKey === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setActiveKey(k)}
                        style={{
                          padding: '10px 0',
                          borderRadius: 3,
                          border: `1px solid ${t.lineStrong}`,
                          background: on ? t.accent : t.bg,
                          color: on ? '#fff' : t.ink,
                          fontFamily: t.monoFont,
                          fontSize: 11.5,
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {k}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technical Spec Sheet */}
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
                  {[
                    ['CHASSIS', 'CNC ALUMINUM'],
                    ['WEIGHT', '0.90 KG'],
                    ['BATTERY', '16 HOURS USB-C'],
                    ['AUDIO', '24-BIT / 96 KHZ'],
                  ].map(([k, v]) => (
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

              {/* Book Spine / Monograph Plate */}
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

            {/* Interactive macOS Command Palette */}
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
                  <div
                    key={cmd}
                    style={{
                      padding: '11px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: idx === 0 ? t.accentSoft : 'transparent',
                      borderLeft: idx === 0 ? `2px solid ${t.accent}` : '2px solid transparent',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 13.5, fontWeight: idx === 0 ? 500 : 400 }}>{cmd}</span>
                      <span style={{ fontSize: 11.5, color: t.inkMuted }}>{cat}</span>
                    </div>
                    <span style={{ fontFamily: t.monoFont, fontSize: 11, padding: '2px 6px', borderRadius: 4, background: t.surfaceAlt, color: t.inkMuted }}>
                      {key}
                    </span>
                  </div>
                ))}

              <div style={{ padding: '9px 16px', background: t.surfaceAlt, borderTop: `1px solid ${t.line}`, display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: t.monoFont, color: t.inkMuted }}>
                <span>Raycast · Local Speed</span>
                <span>↵ Run Command · ⌘K Actions</span>
              </div>
            </div>
          </div>
        )}

        {archetype === 'landing' && styleId === 'tradingview' && (
          <div style={{ padding: compact ? '14px' : '20px 24px', display: 'grid', gridTemplateColumns: compact ? '1fr' : '1.5fr 0.7fr', gap: 14 }}>
            {/* Main Candlestick Chart Panel */}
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

            {/* Right Dense Watchlist */}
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

        {/* ================================================================
            ARCHETYPE 02: DASHBOARD (Adapts to active style tokens & grammar)
            ================================================================ */}
        {archetype === 'dashboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '195px minmax(0, 1fr)', minHeight: 500 }}>
            {!compact && (
              <aside style={{ borderRight: `1px solid ${t.line}`, background: t.surface, padding: '18px 14px' }}>
                <div style={{ fontFamily: t.monoFont, fontSize: 11, color: t.inkMuted, marginBottom: 14 }}>{spec.shortName.toUpperCase()} OPS</div>
                {['总览指标', '工作流队列', '实时日志', '配额账单', '权限策略'].map((nav, i) => (
                  <div
                    key={nav}
                    style={{
                      padding: '8px 10px',
                      borderRadius: t.btnRadius,
                      fontSize: 12.5,
                      fontWeight: i === 0 ? 600 : 400,
                      background: i === 0 ? t.accentSoft : 'transparent',
                      color: i === 0 ? t.ink : t.inkMuted,
                    }}
                  >
                    {nav}
                  </div>
                ))}
              </aside>
            )}

            <div style={{ padding: compact ? '18px 16px' : '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <h3 style={{ margin: 0, fontFamily: t.headingFont, fontSize: 20, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>
                  生产集群实时遥测
                </h3>
                <div style={{ display: 'flex', gap: 6 }}>
                  {([['all', '全部'], ['active', '正常'], ['warn', '告警']] as const).map(([k, lbl]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setDashFilter(k)}
                      style={{
                        padding: '5px 10px',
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
                  <div
                    key={row.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: compact ? '1fr auto' : '82px 1.5fr 1fr 80px 80px',
                      padding: '11px 14px',
                      borderBottom: idx < filteredRows.length - 1 ? `1px solid ${t.line}` : 'none',
                      alignItems: 'center',
                      fontSize: 12.5,
                    }}
                  >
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

        {/* ================================================================
            ARCHETYPE 03: PRICING MATRIX
            ================================================================ */}
        {archetype === 'pricing' && (
          <div style={{ padding: compact ? '26px 18px' : '38px 36px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
              <div>
                <h2 style={{ margin: 0, fontFamily: t.headingFont, fontSize: compact ? 24 : 30, fontWeight: t.headingWeight, letterSpacing: t.headingTracking }}>
                  三档透明方案
                </h2>
                <p style={{ margin: '6px 0 0', fontSize: 13.5, color: t.inkMuted }}>只高亮 1 档推荐方案，每档保留 4 条决定性差异。</p>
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

        {/* ================================================================
            ARCHETYPE 04: DOCS & API READING
            ================================================================ */}
        {archetype === 'docs' && (
          <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '185px minmax(0, 1fr)', minHeight: 500 }}>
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

        {/* ================================================================
            ARCHETYPE 05: SETTINGS & PROGRESSIVE DISCLOSURE
            ================================================================ */}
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
                  <button
                    type="button"
                    onClick={fn as () => void}
                    style={{ width: 40, height: 22, borderRadius: 999, border: `1px solid ${val ? t.accent : t.lineStrong}`, background: val ? t.accent : t.surfaceAlt, position: 'relative', cursor: 'pointer' }}
                  >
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
