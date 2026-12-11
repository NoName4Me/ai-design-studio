import {
  STYLE_DEMO_MAP,
  type PageArchetypeId,
  type StyleDemoId,
} from '../data/styleDemos';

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
      {t.showCrosshairs && (
        <>
          <span style={{ position: 'absolute', top: 6, left: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
          <span style={{ position: 'absolute', top: 6, right: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
          <span style={{ position: 'absolute', bottom: 4, left: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
          <span style={{ position: 'absolute', bottom: 4, right: 8, fontFamily: t.monoFont, fontSize: 10, color: t.lineStrong }}>+</span>
        </>
      )}

      {/* === 12 BESPOKE LANDING COMPOSITIONS === */}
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
              <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 8px', fontSize: 9.5, borderBottom: i < 2 ? `1px solid ${t.line}` : 'none' }}>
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
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 10, alignItems: 'center' }}>
            <div style={{ background: '#141414', color: '#f5f5f2', padding: '10px', borderRadius: 3, fontFamily: t.monoFont }}>
              <div style={{ fontSize: 8.5, color: '#888' }}>SYNTH ENGINE</div>
              <svg width="100%" height="26" viewBox="0 0 110 26" style={{ marginTop: 4 }}>
                <polyline fill="none" stroke="#ff4d00" strokeWidth="1.5" points="0,14 14,14 22,4 32,22 44,10 56,18 68,6 82,20 94,14 110,14" />
              </svg>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, justifyItems: 'center' }}>
              {[t.accent, '#3b82f6', '#737373', '#141414'].map((c, idx) => (
                <div key={idx} style={{ width: 28, height: 28, borderRadius: '50%', background: t.surface, border: `1.5px solid ${t.lineStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: c }} />
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5 }}>
            {['REC', 'PLAY', '01', '02', '03', 'FX'].map((k, i) => (
              <div key={k} style={{ padding: '5px 0', textAlign: 'center', fontFamily: t.monoFont, fontSize: 8.5, borderRadius: 2, background: i === 0 ? t.accent : t.surface, color: i === 0 ? '#fff' : t.ink, border: `1px solid ${t.lineStrong}` }}>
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
              <div key={cmd as string} style={{ padding: '6px 10px', display: 'flex', justifyContent: 'space-between', fontSize: 10, background: active ? t.accentSoft : 'transparent', color: active ? t.ink : t.inkMuted }}>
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
              {[
                [14, 52, 68, true], [28, 44, 58, true], [42, 48, 60, false],
                [56, 36, 52, true], [70, 30, 44, true], [84, 34, 46, false],
                [98, 22, 38, true], [112, 18, 30, true], [126, 12, 24, true],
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
              ['NVDA', '+2.4%', true],
              ['AAPL', '+0.6%', true],
              ['MSFT', '-0.4%', false],
              ['BTC', '+3.1%', true],
            ].map(([sym, d, up]) => (
              <div key={sym as string} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 3, borderBottom: `1px solid ${t.line}` }}>
                <span>{sym as string}</span>
                <span style={{ color: up ? t.positive : t.negative }}>{d as string}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NEW 09: PERPLEXITY (Answer + Source Cards + Inline Citations) */}
      {archetype === 'landing' && styleId === 'perplexity' && (
        <div style={{ padding: '14px 16px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {['[1] W3C DTCG', '[2] Stripe API', '[3] NN/g UX'].map((src) => (
              <div key={src} style={{ padding: '5px 7px', borderRadius: 6, background: t.surface, border: `1px solid ${t.line}`, fontSize: 8.5, fontFamily: t.monoFont, color: t.inkMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {src}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10.5, lineHeight: 1.5, color: t.ink }}>
            Semantic tokens separate raw palettes from UI intent
            <span style={{ marginLeft: 4, padding: '0 4px', borderRadius: 4, background: t.accentSoft, color: t.accent, fontFamily: t.monoFont, fontSize: 9 }}>1</span>
            , enabling zero-flicker dark mode
            <span style={{ marginLeft: 4, padding: '0 4px', borderRadius: 4, background: t.accentSoft, color: t.accent, fontFamily: t.monoFont, fontSize: 9 }}>2</span>.
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 8px', borderRadius: 6, border: `1px solid ${t.lineStrong}`, background: t.surface, fontSize: 9, color: t.inkMuted }}>
            <span>Ask follow-up...</span>
            <span style={{ color: t.accent, fontFamily: t.monoFont }}>PRO · 3 SOURCES</span>
          </div>
        </div>
      )}

      {/* NEW 10: CURSOR (Inline Red/Green Diff + Accept/Reject) */}
      {archetype === 'landing' && styleId === 'cursor' && (
        <div style={{ padding: '12px 14px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: t.monoFont }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 9 }}>
            <span style={{ color: t.inkMuted }}>Button.tsx · Inline Diff</span>
            <span style={{ color: t.positive }}>+2 <span style={{ color: t.negative }}>-1</span></span>
          </div>
          <div style={{ borderRadius: 6, border: `1px solid ${t.line}`, background: t.surface, overflow: 'hidden', fontSize: 9.5, lineHeight: 1.65 }}>
            <div style={{ padding: '2px 8px', color: t.inkMuted }}>12  const styles = {'{'}</div>
            <div style={{ padding: '2px 8px', background: 'rgba(248,113,113,0.16)', color: '#fca5a5' }}>-13   background: &apos;#6366f1&apos;,</div>
            <div style={{ padding: '2px 8px', background: 'rgba(74,222,128,0.14)', color: '#86efac' }}>+13   background: &apos;var(--accent)&apos;,</div>
            <div style={{ padding: '2px 8px', background: 'rgba(74,222,128,0.14)', color: '#86efac' }}>+14   borderRadius: &apos;var(--radius)&apos;,</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, fontSize: 9 }}>
            <span style={{ padding: '3px 7px', borderRadius: 4, border: `1px solid ${t.lineStrong}`, color: t.inkMuted }}>Reject ⌘N</span>
            <span style={{ padding: '3px 7px', borderRadius: 4, background: t.positive, color: '#07160d', fontWeight: 600 }}>Accept ⌘Y</span>
          </div>
        </div>
      )}

      {/* NEW 11: NOTION (Calm White Sheet + Floating / Slash Menu) */}
      {archetype === 'landing' && styleId === 'notion' && (
        <div style={{ padding: '14px 18px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 9, color: t.inkMuted, fontFamily: t.monoFont }}>WORKSPACE / DESIGN SPEC</div>
            <div style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: '-0.025em', marginTop: 3 }}>Q4 Design System RFC</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.95fr', gap: 10, alignItems: 'end' }}>
            <div style={{ fontSize: 9.5, color: t.inkMuted, lineHeight: 1.55 }}>
              <div>Type <span style={{ padding: '1px 4px', borderRadius: 3, background: t.accentSoft, color: t.accent, fontFamily: t.monoFont }}>/</span> for commands</div>
              <div style={{ marginTop: 4, padding: '5px 7px', borderRadius: 4, background: t.surface }}>Core rule: zero hardcoding.</div>
            </div>
            <div style={{ borderRadius: 6, background: '#fff', border: `1px solid ${t.lineStrong}`, boxShadow: t.shadow, padding: 5, fontSize: 8.5 }}>
              <div style={{ padding: '3px 6px', borderRadius: 3, background: t.surface, fontWeight: 600 }}>/ Callout Block</div>
              <div style={{ padding: '3px 6px', color: t.inkMuted }}>/ Token Table</div>
              <div style={{ padding: '3px 6px', color: t.inkMuted }}>/ Code Spec</div>
            </div>
          </div>
        </div>
      )}

      {/* NEW 12: FIGMA (Infinite Dark Canvas + Selection Box + Right Inspector) */}
      {archetype === 'landing' && styleId === 'figma' && (
        <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1.25fr 0.75fr' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14 }}>
            <div style={{ width: 112, height: 68, border: `1.5px solid ${t.accent}`, background: '#262626', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ position: 'absolute', top: -15, left: 0, fontSize: 8.5, fontFamily: t.monoFont, color: t.accent }}>Card / Default</span>
              <span style={{ position: 'absolute', bottom: -16, fontSize: 8, fontFamily: t.monoFont, padding: '1px 4px', borderRadius: 2, background: t.accent, color: '#fff' }}>320 × 184</span>
              <span style={{ fontSize: 9, color: t.inkMuted }}>Auto Layout</span>
            </div>
          </div>
          <div style={{ background: t.surface, borderLeft: `1px solid ${t.line}`, padding: '10px 9px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: t.monoFont, fontSize: 8.5 }}>
            <div style={{ color: t.inkMuted }}>DESIGN</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
              <div style={{ padding: '3px 5px', background: t.bg, borderRadius: 3 }}>W 320</div>
              <div style={{ padding: '3px 5px', background: t.bg, borderRadius: 3 }}>H 184</div>
              <div style={{ padding: '3px 5px', background: t.bg, borderRadius: 3 }}>R 8</div>
              <div style={{ padding: '3px 5px', background: t.bg, borderRadius: 3 }}>G 12</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, paddingTop: 6, borderTop: `1px solid ${t.line}` }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: t.accent }} />
              <span>0D99FF · 100%</span>
            </div>
          </div>
        </div>
      )}

      {/* === OTHER 4 ARCHETYPES IN THE GALLERY GRID === */}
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
            <div key={tier as string} style={{ padding: '10px 8px', background: t.surface, borderRadius: t.radius, border: rec ? `1.5px solid ${t.accent}` : `1px solid ${t.line}`, boxShadow: rec ? t.shadow : 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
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
              <div key={label as string} style={{ padding: '7px 10px', borderBottom: i < 2 ? `1px solid ${t.line}` : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 9.5 }}>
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
