import React, { useState } from 'react';

interface Palette {
  code: string;
  name: string;
  archetype: string;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accentFg: string;
}

const PALETTES: Record<string, Palette> = {
  swiss: {
    code: 'SWISS',
    name: 'Swiss Editorial Paper',
    archetype: '建筑出版与知识工作台',
    bg: '#f6f5f0',
    surface: '#ffffff',
    ink: '#141413',
    muted: '#5c5b55',
    line: '#dfddd5',
    accent: '#b84222',
    accentFg: '#ffffff',
  },
  kyoto: {
    code: 'KYOTO',
    name: 'Kyoto Blueprint',
    archetype: '工程手册与技术平台',
    bg: '#f5f7fa',
    surface: '#ffffff',
    ink: '#0f172a',
    muted: '#475569',
    line: '#dce3ec',
    accent: '#0f4c81',
    accentFg: '#ffffff',
  },
  obsidian: {
    code: 'OBSIDIAN',
    name: 'Obsidian Studio',
    archetype: '量化终端与专业暗色工具',
    bg: '#111110',
    surface: '#191917',
    ink: '#f2f1eb',
    muted: '#9e9c93',
    line: '#2b2b27',
    accent: '#d99b38',
    accentFg: '#111110',
  },
  linear: {
    code: 'SLATE',
    name: 'Precision Slate',
    archetype: '键盘优先开发者工具',
    bg: '#0d1117',
    surface: '#141922',
    ink: '#eef2f6',
    muted: '#8b97a8',
    line: '#252e3c',
    accent: '#4f9cf9',
    accentFg: '#08121f',
  },
  aesop: {
    code: 'SAND',
    name: 'Botanical Sand',
    archetype: '器物品牌与生活美学',
    bg: '#f3efe6',
    surface: '#faf7f0',
    ink: '#24211c',
    muted: '#6b6458',
    line: '#ddd5c5',
    accent: '#4b5a3d',
    accentFg: '#faf7f0',
  },
};

const FONTS: Record<string, { name: string; h: string; b: string }> = {
  serif: {
    name: 'Editorial Serif + Clean Sans',
    h: '"Newsreader","Songti SC",Georgia,serif',
    b: '"Inter",-apple-system,"PingFang SC",sans-serif',
  },
  sans: {
    name: 'Geometric Sans Unified',
    h: '"Inter",-apple-system,"PingFang SC",sans-serif',
    b: '"Inter",-apple-system,"PingFang SC",sans-serif',
  },
  mono: {
    name: 'Technical Mono + Crisp Sans',
    h: '"JetBrains Mono","SF Mono",monospace',
    b: '"Inter",-apple-system,"PingFang SC",sans-serif',
  },
};

type OutputTab = 'design_md' | 'dtcg_json' | 'spec_md' | 'skill_md';

export default function ContractGenerator() {
  const [palKey, setPalKey] = useState('swiss');
  const [ratio, setRatio] = useState(1.25);
  const [radius, setRadius] = useState(8);
  const [spaceMult, setSpaceMult] = useState(1.0);
  const [fontKey, setFontKey] = useState('serif');
  const [projectTitle, setProjectTitle] = useState('My AI Workbench');
  const [antiGoal, setAntiGoal] = useState('不做纯文本聊天套壳；不堆砌无数据支撑的营销徽章');
  const [tab, setTab] = useState<OutputTab>('design_md');

  const p = PALETTES[palKey];
  const f = FONTS[fontKey];
  const h1Size = (15 * Math.pow(ratio, 3)).toFixed(1);
  const h2Size = (15 * Math.pow(ratio, 2)).toFixed(1);
  const unit = (8 * spaceMult).toFixed(1);

  const designMd = `# DESIGN.md — ${projectTitle}

## 1. Visual Archetype & Color Budget (90 / 9 / 1)
- Archetype: **${p.name}** (${p.archetype})
- Canvas & Surface (90%): \`${p.bg}\` / \`${p.surface}\`
- Structural 1px Hairline (9%): \`${p.line}\`
- Single Restrained Accent (1%): \`${p.accent}\` (foreground \`${p.accentFg}\`) — reserved strictly for the single primary CTA and active states.

## 2. Typography & Optical Alignment
- Pairing: \`${f.name}\` | Modular Scale: \`${ratio.toFixed(3)}\` (H1 \`${h1Size}px\`, H2 \`${h2Size}px\`, Body \`15px\`).
- Display tracking: \`-0.025em\`, line-height \`1.14\`. Body measure: \`58–66ch\`, line-height \`1.65\`.
- Mandatory \`font-variant-numeric: tabular-nums\` and right-alignment on all numerical tables & KPIs.

## 3. Geometry & Container Diet
- Border radius: \`${radius}px\` consistently across containers; never mix sharp 2px boxes with 999px pills arbitrarily.
- Spacing unit: \`${unit}px\` (${spaceMult.toFixed(1)}x rhythm). Never nest cards inside cards; separate sections with 1px hairlines and negative space.

## 4. Strict Negative Constraints (Anti-Slop)
- NO purple/pink neon gradients or colored glow box-shadows.
- NO decorative emojis in headings, tabs, buttons, or metric tiles (use crisp 1.75px monochrome SVG icons).
- NO more than ONE filled primary CTA button per viewport section.
- Project-specific Anti-Goal: ${antiGoal}`;

  const dtcgJson = JSON.stringify(
    {
      $schema: 'https://tr.designtokens.org/format/',
      meta: {
        spec: 'W3C Design Tokens 2025.10 (DTCG)',
        project: projectTitle,
        archetype: p.name,
      },
      color: {
        primitive: {
          canvas: { $value: p.bg, $type: 'color' },
          surface: { $value: p.surface, $type: 'color' },
          ink: { $value: p.ink, $type: 'color' },
          muted: { $value: p.muted, $type: 'color' },
          hairline: { $value: p.line, $type: 'color' },
          accent: { $value: p.accent, $type: 'color' },
        },
        semantic: {
          'bg.page': { $value: '{color.primitive.canvas}', $type: 'color' },
          'bg.card': { $value: '{color.primitive.surface}', $type: 'color' },
          'text.primary': { $value: '{color.primitive.ink}', $type: 'color' },
          'text.secondary': { $value: '{color.primitive.muted}', $type: 'color' },
          'border.subtle': { $value: '{color.primitive.hairline}', $type: 'color' },
          'action.primary': { $value: '{color.primitive.accent}', $type: 'color' },
        },
      },
      dimension: {
        'radius.md': { $value: `${radius}px`, $type: 'dimension' },
        'space.unit': { $value: `${unit}px`, $type: 'dimension' },
        'text.h1': { $value: `${h1Size}px`, $type: 'dimension' },
        'text.h2': { $value: `${h2Size}px`, $type: 'dimension' },
      },
    },
    null,
    2
  );

  const specMd = `# SPEC.md — ${projectTitle}

## 1. Product Intent & Anti-Goals
- Visual Contract: Read \`DESIGN.md\` and \`tokens.json\` before writing any UI code.
- Anti-Goals: ${antiGoal}

## 2. State Completeness Acceptance Matrix
Every core screen MUST implement and verify all 9 states:
- [ ] Ideal (happy path with realistic copy & tabular-nums)
- [ ] Empty (value proposition + primary CTA + 1-click sample loader)
- [ ] Loading (layout-matched skeleton, zero CLS)
- [ ] Partial (graceful degradation of failed secondary panels)
- [ ] Error (plain-language cause + data-safety confirmation + recovery CTA)
- [ ] Offline (read-only banner or local queue indicator)
- [ ] Extreme (long unbroken strings truncated safely, 6-digit numbers aligned)
- [ ] Permission (role explanation + request-access path + masked secrets)
- [ ] Destructive (blast-radius summary + typed confirmation for irreversible actions)

## 3. Verification Loop
1. Render in real headless browser (desktop 1440px + mobile 390px, light + dark).
2. Run an independent reviewer subagent against \`SKILL.md\` with zero prior generation context.`;

  const skillMd = `---
name: ${projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-ui-craft
description: Enforces ${p.name} visual discipline, 9-state product completeness, and anti-slop visual verification for ${projectTitle}.
---

# UI & Product Craft Skill

1. **Read First**: Load \`DESIGN.md\`, \`tokens.json\`, and \`SPEC.md\` before generating or editing any UI component.
2. **Enforce 90/9/1 Color Budget**: Keep >=90% of pixels in \`${p.bg}\` / \`${p.surface}\`. Use \`${p.accent}\` solely for the primary CTA or active signal.
3. **Reject AI Slop**: Zero purple gradients, zero nested cards, zero decorative emojis, zero multi-CTA collisions.
4. **Verify in Browser**: Capture desktop + mobile screenshots and audit squint focal point, 8px grid alignment, tabular-nums, and dark-mode border legibility before reporting completion.`;

  const outputMap: Record<OutputTab, { label: string; filename: string; content: string }> = {
    design_md: { label: 'DESIGN.md', filename: 'DESIGN.md', content: designMd },
    dtcg_json: { label: 'W3C tokens.json', filename: 'tokens.json', content: dtcgJson },
    spec_md: { label: '产品 SPEC.md', filename: 'SPEC.md', content: specMd },
    skill_md: { label: 'Agent SKILL.md', filename: 'SKILL.md', content: skillMd },
  };

  const activeOut = outputMap[tab];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(290px, 340px) minmax(0, 1fr)', gap: 24, alignItems: 'start' }}>
      <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>项目名称</label>
          <input
            type="text"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />
        </div>

        <div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            <span>行业表面色板</span>
            <span className="font-mono-tech" style={{ color: 'var(--muted)' }}>{p.code}</span>
          </label>
          <select
            value={palKey}
            onChange={(e) => setPalKey(e.target.value)}
            style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          >
            {Object.entries(PALETTES).map(([k, v]) => (
              <option key={k} value={k}>{v.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            <span>排版字阶比例</span>
            <span className="font-mono-tech" style={{ color: 'var(--muted)' }}>{ratio.toFixed(3)}</span>
          </label>
          <select
            value={String(ratio)}
            onChange={(e) => setRatio(parseFloat(e.target.value))}
            style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          >
            <option value="1.125">1.125 · Major Second（高密度终端）</option>
            <option value="1.2">1.200 · Minor Third（通用 SaaS）</option>
            <option value="1.25">1.250 · Major Third（经典出版/文档）</option>
            <option value="1.333">1.333 · Perfect Fourth（强张力官网）</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            <span>圆角纪律</span>
            <span className="font-mono-tech" style={{ color: 'var(--muted)' }}>{radius}px</span>
          </label>
          <input type="range" min={0} max={16} step={2} value={radius} onChange={(e) => setRadius(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
            <span>留白呼吸倍率</span>
            <span className="font-mono-tech" style={{ color: 'var(--muted)' }}>{spaceMult.toFixed(1)}x</span>
          </label>
          <input type="range" min={0.8} max={1.4} step={0.1} value={spaceMult} onChange={(e) => setSpaceMult(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>标题字体配对</label>
          <select
            value={fontKey}
            onChange={(e) => setFontKey(e.target.value)}
            style={{ width: '100%', padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          >
            <option value="serif">衬线标题 + 无衬线正文（编辑感）</option>
            <option value="sans">几何无衬线通配（开发者工具）</option>
            <option value="mono">等宽标题 + 紧致无衬线（仪器感）</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6 }}>产品反目标（Anti-Goal）</label>
          <textarea
            rows={2}
            value={antiGoal}
            onChange={(e) => setAntiGoal(e.target.value)}
            style={{ width: '100%', padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 12.5 }}
          />
        </div>

        <button
          type="button"
          className="btn primary"
          style={{ justifyContent: 'center' }}
          onClick={() => (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(activeOut.content, `已复制 ${activeOut.filename}`)}
        >
          一键复制当前 {activeOut.filename}
        </button>
      </aside>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div
          style={{
            background: p.bg,
            color: p.ink,
            border: `1px solid ${p.line}`,
            borderRadius: radius,
            overflow: 'hidden',
            transition: 'all 180ms var(--ease)',
          }}
        >
          <div style={{ padding: '10px 16px', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: 11, borderBottom: `1px solid ${p.line}` }}>
            <span>LIVE SURFACE · {projectTitle.toUpperCase()}</span>
            <span>{p.name} · {ratio.toFixed(3)} · {radius}px</span>
          </div>
          <div style={{ padding: Math.round(24 * spaceMult), display: 'flex', flexDirection: 'column', gap: Math.round(18 * spaceMult), fontFamily: f.b }}>
            <div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '0.08em', fontWeight: 600, color: p.accent }}>
                CONTRACT-DRIVEN UI PREVIEW
              </div>
              <h2 style={{ fontFamily: f.h, fontSize: `${h1Size}px`, margin: '8px 0 8px', lineHeight: 1.15, letterSpacing: '-0.025em', fontWeight: 500 }}>
                先锁死产品边界与视觉契约，再让 AI 生成代码
              </h2>
              <p style={{ margin: 0, color: p.muted, maxWidth: '58ch', lineHeight: 1.65, fontSize: 14.5 }}>
                这套实时预览直接映射到右侧四份标准协议文件。无论切换哪款 Coding Agent，都能稳定复现一致的排版、留白与色彩克制。
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
              {[
                { k: 'TTFT P95', v: '284 ms' },
                { k: 'CACHE HIT', v: '93.1%' },
                { k: 'UNIT COST', v: '$0.012' },
              ].map((m) => (
                <div key={m.k} style={{ background: p.surface, border: `1px solid ${p.line}`, borderRadius: radius, padding: Math.round(13 * spaceMult) }}>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10.5, color: p.muted }}>{m.k}</div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 19, fontWeight: 700, marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{m.v}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, paddingTop: 14, borderTop: `1px solid ${p.line}` }}>
              <span style={{ fontSize: 12.5, color: p.muted }}>单视口唯一主按钮，次按钮保持描边克制。</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" style={{ padding: '7px 13px', borderRadius: Math.max(4, radius - 2), border: `1px solid ${p.line}`, background: 'transparent', color: p.ink, fontSize: 13 }}>
                  查看 SPEC
                </button>
                <button type="button" style={{ padding: '7px 13px', borderRadius: Math.max(4, radius - 2), border: 0, background: p.accent, color: p.accentFg, fontSize: 13, fontWeight: 600 }}>
                  应用契约
                </button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div className="pill-group">
            {(Object.keys(outputMap) as OutputTab[]).map((k) => (
              <button key={k} type="button" className={`pill ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>
                {outputMap[k].label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn"
            onClick={() => (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(activeOut.content, `已复制 ${activeOut.filename}`)}
          >
            复制 {activeOut.filename}
          </button>
        </div>

        <pre className="code-block">{activeOut.content}</pre>
      </div>
    </div>
  );
}
