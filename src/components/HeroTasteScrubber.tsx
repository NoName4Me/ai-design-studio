import React, { useState } from 'react';

export default function HeroTasteScrubber() {
  const [pos, setPos] = useState(54);

  return (
    <div
      style={{
        border: '1px solid var(--line-strong)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--surface-elevated)',
        boxShadow: 'var(--shadow-md)',
        overflow: 'hidden',
      }}
    >
      {/* Instrument header bar */}
      <div
        style={{
          padding: '10px 16px',
          borderBottom: '1px solid var(--line)',
          background: 'var(--surface)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
          <span>LIVE CALIBRATION · SLOP → CRAFT</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[
            { label: 'AI 默认', v: 100 },
            { label: '50/50', v: 50 },
            { label: '精修稿', v: 0 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setPos(preset.v)}
              className="font-mono-tech"
              style={{
                padding: '2px 7px',
                borderRadius: 4,
                border: '1px solid var(--line)',
                background: Math.abs(pos - preset.v) <= 4 ? 'var(--ink)' : 'transparent',
                color: Math.abs(pos - preset.v) <= 4 ? 'var(--bg)' : 'var(--muted)',
                fontSize: 10.5,
                cursor: 'pointer',
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split comparison viewport */}
      <div style={{ position: 'relative', height: 298, userSelect: 'none', overflow: 'hidden', background: 'var(--bg)' }}>
        {/* Base Layer: Crafted Swiss-Japanese Editorial Card */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 410,
              background: 'var(--surface-elevated)',
              border: '1px solid var(--line-strong)',
              borderRadius: 10,
              padding: 20,
              color: 'var(--ink)',
            }}
          >
            <div
              className="font-mono-tech"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: 10.5,
                color: 'var(--muted)',
                paddingBottom: 10,
                borderBottom: '1px solid var(--line)',
              }}
            >
              <span>STUDIO PLAN · 90/9/1</span>
              <span className="tag ok">CRAFTED</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '14px 0 8px' }}>
              <strong className="font-editorial tabular" style={{ fontSize: 32, lineHeight: 1 }}>$49</strong>
              <span className="font-mono-tech" style={{ fontSize: 11.5, color: 'var(--muted)' }}>/ seat · monthly</span>
            </div>
            <div
              className="font-mono-tech tabular"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '6px 12px',
                padding: '12px 0',
                margin: '10px 0 14px',
                borderTop: '1px solid var(--line)',
                borderBottom: '1px solid var(--line)',
                fontSize: 12,
                color: 'var(--ink-secondary)',
              }}
            >
              <span>并发吞吐配额</span><b style={{ color: 'var(--ink)' }}>120 req/min</b>
              <span>前缀缓存命中</span><b style={{ color: 'var(--ink)' }}>90% 折扣</b>
              <span>审计与安全</span><b style={{ color: 'var(--ink)' }}>SSO + 90d</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>1px 细线 · 单一主操作</span>
              <span className="btn primary" style={{ padding: '6px 12px', fontSize: 12 }}>升级至 Studio</span>
            </div>
          </div>
        </div>

        {/* Clipped Overlay Layer: AI Default Slop */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
            background: '#161224',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 410,
              borderRadius: 20,
              padding: 20,
              background: 'linear-gradient(135deg,#6366f1 0%,#a855f7 55%,#ec4899 100%)',
              color: '#fff',
              boxShadow: '0 18px 40px rgba(168,85,247,0.45)',
            }}
          >
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 8 }}>
              {['AI POWERED', 'POPULAR', '10X FASTER'].map((t) => (
                <span key={t} style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.24)' }}>{t}</span>
              ))}
            </div>
            <div style={{ fontSize: 19, fontWeight: 800 }}>Super Pro AI Magic Plan</div>
            <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 12, padding: '8px 12px', margin: '10px 0', fontSize: 24, fontWeight: 900 }}>
              $49 <span style={{ fontSize: 11, fontWeight: 400 }}>/user/mo</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 12, padding: '8px 12px', marginBottom: 12, fontSize: 12, lineHeight: 1.55 }}>
              <div>+ Unlimited Next-Gen AI Magic</div>
              <div>+ 24/7 VIP Priority Support</div>
            </div>
            <div style={{ width: '100%', textAlign: 'center', padding: '8px', borderRadius: 999, background: 'linear-gradient(90deg,#facc15,#fb7185)', color: '#111', fontWeight: 800, fontSize: 12.5 }}>
              Get Started Now &gt;&gt;
            </div>
          </div>
        </div>

        {/* Vertical divider handle */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${pos}%`,
            width: 2,
            background: 'var(--accent)',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: 'var(--ink)',
              color: 'var(--bg)',
              border: '2px solid var(--surface-elevated)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--mono)',
              fontSize: 10,
              fontWeight: 700,
              boxShadow: '0 2px 10px rgba(0,0,0,0.25)',
            }}
          >
            ↔
          </div>
        </div>
      </div>

      {/* Tactile Scrubber Slider Footer */}
      <div
        style={{
          padding: '10px 16px',
          borderTop: '1px solid var(--line)',
          background: 'var(--surface)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--danger)', whiteSpace: 'nowrap' }}>AI SLOP</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          aria-label="拖动对比 AI 默认输出与精修设计稿"
          onChange={(e) => setPos(Number(e.target.value))}
          style={{ flex: 1 }}
        />
        <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--ok)', whiteSpace: 'nowrap' }}>CRAFTED</span>
      </div>
    </div>
  );
}
