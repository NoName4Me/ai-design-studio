export type StyleDemoId =
  | 'linear'
  | 'stripe'
  | 'vercel'
  | 'aesop'
  | 'teenage'
  | 'editorial'
  | 'raycast'
  | 'tradingview'
  | 'perplexity'
  | 'cursor'
  | 'notion'
  | 'figma';

export type PageArchetypeId = 'landing' | 'dashboard' | 'pricing' | 'docs' | 'settings';

export interface StyleDemoSpec {
  id: StyleDemoId;
  name: string;
  shortName: string;
  subtitle: string;
  era: string;
  isDark: boolean;
  swatches: [string, string, string, string];
  tokens: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    ink: string;
    inkMuted: string;
    line: string;
    lineStrong: string;
    accent: string;
    accentInk: string;
    accentSoft: string;
    positive: string;
    negative: string;
    radius: string;
    btnRadius: string;
    shadow: string;
    headingFont: string;
    bodyFont: string;
    monoFont: string;
    headingTracking: string;
    headingWeight: number;
    heroGlow: string;
    showCrosshairs?: boolean;
    uppercaseLabels?: boolean;
  };
  designNotes: {
    surface: string;
    typography: string;
    discipline: string;
  };
  designMdSnippet: string;
}

const FONT_SANS =
  '"SF Pro Display", "PingFang SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
const FONT_SERIF =
  '"Iowan Old Style", "Palatino Linotype", "Songti SC", "Noto Serif SC", Georgia, serif';
const FONT_MONO =
  '"SF Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

export const PAGE_ARCHETYPES: { id: PageArchetypeId; label: string; en: string; desc: string }[] = [
  { id: 'landing', label: '产品落地页', en: 'SaaS Landing', desc: '首屏叙事 + 行动出口 + Bento 价值网格' },
  { id: 'dashboard', label: '数据控制台', en: 'Dashboard', desc: '侧栏导航 + KPI 指标 + 状态筛选与数据表' },
  { id: 'pricing', label: '定价转化页', en: 'Pricing Matrix', desc: '月/年切换 + 3 档方案对比 + 信任条' },
  { id: 'docs', label: '文档与阅读页', en: 'Docs & API', desc: '三栏目录 + 62ch 精排正文 + 交互代码沙盒' },
  { id: 'settings', label: '设置工作台', en: 'Settings & Form', desc: '渐进披露表单 + 实时开关 + 防误触危险区' },
];

export const STYLE_DEMOS: StyleDemoSpec[] = [
  {
    id: 'linear',
    name: 'Linear · 暗色精密工程',
    shortName: 'Linear',
    subtitle: '暗墨微光层级、1px 半透明细线、键盘优先的低噪声工具美学',
    era: 'DEV TOOLS · 2026',
    isDark: true,
    swatches: ['#0b0c0e', '#14161b', '#5e6ad2', '#eef0f4'],
    tokens: {
      bg: '#0b0c0e',
      surface: '#13151a',
      surfaceAlt: '#191c24',
      ink: '#eef0f4',
      inkMuted: '#8a8f98',
      line: 'rgba(255,255,255,0.08)',
      lineStrong: 'rgba(255,255,255,0.16)',
      accent: '#5e6ad2',
      accentInk: '#ffffff',
      accentSoft: 'rgba(94,106,210,0.16)',
      positive: '#4ade80',
      negative: '#f87171',
      radius: '10px',
      btnRadius: '7px',
      shadow: '0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 32px rgba(0,0,0,0.45)',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.03em',
      headingWeight: 600,
      heroGlow: 'radial-gradient(60% 45% at 50% 0%, rgba(94,106,210,0.18) 0%, rgba(11,12,14,0) 75%)',
    },
    designNotes: {
      surface: '三级暗墨微差（#0B0C0E → #13151A → #191C24），用顶部 1px 内高光替代廉价投影。',
      typography: '紧收无衬线标题（-0.03em）配等宽快捷键角标（K / C / ⌘K），信息密度高却不压迫。',
      discipline: '克制的靛蓝（#5E6AD2）只给唯一主操作和选中态，杜绝大面积霓虹发光。',
    },
    designMdSnippet: `# Style Contract: Linear Dark Precision
- Surface hierarchy: Canvas #0B0C0E, Card #13151A, Elevated #191C24.
- Hairlines: 1px solid rgba(255,255,255,0.08); top-edge subtle 1px highlight.
- Accent: #5E6AD2 strictly for primary CTA and active focus; zero rainbow gradients.
- Typography: Tight sans headings (-0.03em), monospace keyboard hints, tabular-nums for all metrics.`,
  },
  {
    id: 'stripe',
    name: 'Stripe · 金融级清晰与信任',
    shortName: 'Stripe',
    subtitle: '冷灰白纸面、深海蓝主字、电光靛蓝点缀与柔和分层阴影',
    era: 'FINTECH & API · 2026',
    isDark: false,
    swatches: ['#f6f9fc', '#ffffff', '#0a2540', '#635bff'],
    tokens: {
      bg: '#f6f9fc',
      surface: '#ffffff',
      surfaceAlt: '#eef3f8',
      ink: '#0a2540',
      inkMuted: '#425466',
      line: 'rgba(10,37,64,0.09)',
      lineStrong: 'rgba(10,37,64,0.18)',
      accent: '#635bff',
      accentInk: '#ffffff',
      accentSoft: 'rgba(99,91,255,0.10)',
      positive: '#00875a',
      negative: '#df1b41',
      radius: '12px',
      btnRadius: '999px',
      shadow: '0 6px 24px -6px rgba(10,37,64,0.09), 0 1px 3px rgba(10,37,64,0.05)',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.025em',
      headingWeight: 700,
      heroGlow: 'radial-gradient(55% 40% at 85% 0%, rgba(99,91,255,0.11) 0%, rgba(0,212,255,0.06) 45%, transparent 80%)',
    },
    designNotes: {
      surface: '冷调浅灰底（#F6F9FC）托起纯白卡片，辅以带蓝灰底色的双层柔和悬浮阴影。',
      typography: '深海蓝 #0A2540 替代死黑文字，清晰传达金融与基础设施的权威可信感。',
      discipline: '电光靛蓝（#635BFF）胶囊主按钮 + 实时可交互示例，让复杂金融逻辑一目了然。',
    },
    designMdSnippet: `# Style Contract: Stripe Financial Clarity
- Surface: Cool slate canvas #F6F9FC with crisp #FFFFFF elevated cards.
- Ink: Deep navy #0A2540 primary, #425466 secondary (never pure harsh black).
- Accent: #635BFF pill primary buttons; soft blue-tinted multi-layer elevation shadow.
- Pattern: Pair prose explanations with live interactive code/preview sandboxes.`,
  },
  {
    id: 'vercel',
    name: 'Vercel Geist · 极简瑞士黑白网格',
    shortName: 'Vercel Geist',
    subtitle: '高反差纯黑白灰阶、外露 1px 结构网格与十字准星',
    era: 'SWISS MONO · 2026',
    isDark: false,
    swatches: ['#fafafa', '#ffffff', '#000000', '#0070f3'],
    tokens: {
      bg: '#fafafa',
      surface: '#ffffff',
      surfaceAlt: '#f2f2f2',
      ink: '#000000',
      inkMuted: '#666666',
      line: '#e5e5e5',
      lineStrong: '#cccccc',
      accent: '#000000',
      accentInk: '#ffffff',
      accentSoft: 'rgba(0,0,0,0.06)',
      positive: '#0070f3',
      negative: '#e00000',
      radius: '6px',
      btnRadius: '6px',
      shadow: 'none',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.04em',
      headingWeight: 700,
      heroGlow: 'none',
      showCrosshairs: true,
    },
    designNotes: {
      surface: '彻底放弃阴影装饰，靠纯白表面、#FAFAFA 浅底与 1px 建筑网格线建立绝对秩序。',
      typography: '极紧字距（-0.04em）的几何无衬线大标题 + 等宽代码标签，零视觉废话。',
      discipline: '主按钮直接采用纯黑实心，彩色仅留给语义蓝（状态）与语义红（故障）。',
    },
    designMdSnippet: `# Style Contract: Vercel Geist Monochrome Grid
- Palette: Strict grayscale (#FAFAFA, #FFFFFF, #E5E5E5, #666666, #000000).
- Elevation: Zero drop shadows; rely solely on 1px architectural borders and grid alignment.
- Typography: Tight geometric display (-0.04em) paired with crisp monospace telemetry.
- Color budget: Primary button is pure #000000; reserve #0070F3 / #E00000 strictly for semantics.`,
  },
  {
    id: 'aesop',
    name: 'Aesop · 暖纸植物学画册',
    shortName: 'Aesop',
    subtitle: '羊皮纸暖底、0px 锐利画框边框、衬线大标题与极度充裕的负空间',
    era: 'QUIET LUXURY · CRAFT',
    isDark: false,
    swatches: ['#fffef2', '#f4f0e4', '#333333', '#8c6a4a'],
    tokens: {
      bg: '#fffef2',
      surface: '#faf7ec',
      surfaceAlt: '#f0ead8',
      ink: '#333333',
      inkMuted: '#6b655c',
      line: 'rgba(51,51,51,0.14)',
      lineStrong: 'rgba(51,51,51,0.34)',
      accent: '#333333',
      accentInk: '#fffef2',
      accentSoft: 'rgba(140,106,74,0.12)',
      positive: '#4f6d52',
      negative: '#9e3f32',
      radius: '0px',
      btnRadius: '0px',
      shadow: 'none',
      headingFont: FONT_SERIF,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.015em',
      headingWeight: 400,
      heroGlow: 'none',
    },
    designNotes: {
      surface: '温和的羊皮暖底（#FFFEF2），全面采用 0px 直角与 1px 细描边，呈现美术馆器物感。',
      typography: '古典衬线常规字重（400）做主标题，拒绝粗暴加粗，靠字号反差与大留白呼吸。',
      discipline: '无任何促销亮色或圆润气泡感，用极低饱和度陶土与炭灰锚定静谧高端心智。',
    },
    designMdSnippet: `# Style Contract: Aesop Quiet Editorial
- Palette: Warm parchment #FFFEF2, linen #FAF7EC, charcoal ink #333333, umber accent #8C6A4A.
- Geometry: Strictly 0px sharp corners, 1px hairline frames, zero shadows, generous negative space.
- Typography: Regular-weight serif display headings paired with calm sans body text.
- Restraint: Zero badges/confetti; let whitespace and proportion carry hierarchy.`,
  },
  {
    id: 'teenage',
    name: 'Teenage Engineering · 工业硬件仪器',
    shortName: 'Teenage Eng.',
    subtitle: '阳极氧化铝灰机身、等宽丝印标签、2px 锐角与安全橙硬件高亮',
    era: 'INDUSTRIAL · BAUHAUS',
    isDark: false,
    swatches: ['#e8e8e5', '#f5f5f2', '#141414', '#ff4d00'],
    tokens: {
      bg: '#e8e8e5',
      surface: '#f5f5f2',
      surfaceAlt: '#ddddda',
      ink: '#141414',
      inkMuted: '#575754',
      line: 'rgba(20,20,20,0.16)',
      lineStrong: 'rgba(20,20,20,0.42)',
      accent: '#ff4d00',
      accentInk: '#ffffff',
      accentSoft: 'rgba(255,77,0,0.12)',
      positive: '#008f5a',
      negative: '#d9261c',
      radius: '3px',
      btnRadius: '3px',
      shadow: '0 1px 0 rgba(255,255,255,0.75) inset',
      headingFont: FONT_MONO,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.02em',
      headingWeight: 600,
      heroGlow: 'none',
      uppercaseLabels: true,
    },
    designNotes: {
      surface: '冷哑光铝合金底（#E8E8E5）配 2–3px 精密倒角，像一台可直接上手拧旋钮的合成器。',
      typography: '等宽丝印风格标题与全大写编号标签（CH-01 / 60HZ），每个字符都有物理刻度感。',
      discipline: '国际安全橙（#FF4D00）只用于核心触发键与运行指示点，冷静克制又极具辨识度。',
    },
    designMdSnippet: `# Style Contract: Teenage Engineering Industrial
- Palette: Anodized aluminum #E8E8E5, panel #F5F5F2, silkscreen ink #141414, safety orange #FF4D00.
- Geometry: Tight 2-3px radius, crisp 1px borders, subtle top-bevel highlight.
- Typography: Monospace headings and uppercase indexed labels (01 / 02 / SYS).
- Discipline: Use #FF4D00 exclusively for primary triggers and live indicator dots.`,
  },
  {
    id: 'editorial',
    name: 'Stripe Press / Kinfolk · 出版级书纸',
    shortName: 'Editorial Press',
    subtitle: '温润书纸底色、高反差衬线主标题、朱砂陶土强调与杂志留白节奏',
    era: 'EDITORIAL · PRINT',
    isDark: false,
    swatches: ['#f7f5f0', '#fffefc', '#1a1918', '#c84b24'],
    tokens: {
      bg: '#f7f5f0',
      surface: '#fffefc',
      surfaceAlt: '#efece3',
      ink: '#1a1918',
      inkMuted: '#625e57',
      line: 'rgba(26,25,24,0.11)',
      lineStrong: 'rgba(26,25,24,0.24)',
      accent: '#c84b24',
      accentInk: '#ffffff',
      accentSoft: 'rgba(200,75,36,0.10)',
      positive: '#1f6f54',
      negative: '#b52b27',
      radius: '6px',
      btnRadius: '4px',
      shadow: '0 2px 10px rgba(26,25,24,0.04)',
      headingFont: FONT_SERIF,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.02em',
      headingWeight: 600,
      heroGlow: 'none',
    },
    designNotes: {
      surface: '实体印刷书籍的米白纸面（#F7F5F0）+ 纯净内页白（#FFFEFC），长时间阅读零疲劳。',
      typography: '衬线大标题负责确立权威与情绪，无衬线正文负责 62ch 舒适阅读节奏。',
      discipline: '单点朱砂陶土（#C84B24）像古籍印章一样点亮章节与核心动作，耐看不过时。',
    },
    designMdSnippet: `# Style Contract: Editorial Press & Kinfolk
- Palette: Book paper #F7F5F0, sheet #FFFEFC, deep ink #1A1918, terracotta stamp #C84B24.
- Typography: Editorial serif display headings + legible sans body constrained to 62ch measure.
- Structure: Hairline section rules, numbered kickers, calm asymmetric grid pacing.`,
  },
  {
    id: 'raycast',
    name: 'Raycast · 桌面原生效率面板',
    shortName: 'Raycast',
    subtitle: '碳黑磨砂浮层、12px 桌面圆角、珊瑚红焦点与底部固定快捷键栏',
    era: 'DESKTOP OS · 2026',
    isDark: true,
    swatches: ['#111114', '#1b1b21', '#ff6363', '#f4f4f6'],
    tokens: {
      bg: '#111114',
      surface: '#1a1a20',
      surfaceAlt: '#24242d',
      ink: '#f4f4f6',
      inkMuted: '#9898a6',
      line: 'rgba(255,255,255,0.09)',
      lineStrong: 'rgba(255,255,255,0.18)',
      accent: '#ff6363',
      accentInk: '#ffffff',
      accentSoft: 'rgba(255,99,99,0.15)',
      positive: '#34d399',
      negative: '#fb7185',
      radius: '12px',
      btnRadius: '8px',
      shadow: '0 16px 40px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.06) inset',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.025em',
      headingWeight: 600,
      heroGlow: 'radial-gradient(50% 40% at 50% 0%, rgba(255,99,99,0.14) 0%, transparent 75%)',
    },
    designNotes: {
      surface: '原生 macOS 碳黑浮窗质感（#111114 / #1A1A20），12px 柔和圆角与清晰内描边。',
      typography: '清晰紧凑的列表语法 + 显式按键胶囊（↵ / ⌘K），鼓励全程脱离鼠标操作。',
      discipline: '克制的珊瑚红（#FF6363）聚焦当前核心动作，避免冷冰冰的纯蓝开发者模板感。',
    },
    designMdSnippet: `# Style Contract: Raycast Native Command
- Palette: Carbon base #111114, floating panel #1A1A20, warm coral #FF6363, crisp text #F4F4F6.
- Geometry: Tactile 12px card radius, 8px control radius, subtle 1px top inner bevel.
- Interaction: Explicit keyboard shortcut pills and unified list-row affordances.`,
  },
  {
    id: 'tradingview',
    name: 'TradingView · 量化高密度终端',
    shortName: 'TradingView',
    subtitle: '深海蓝黑低疲劳画布、极紧凑 4px 面板、全等宽数字与纯语义红绿',
    era: 'QUANT & DATA · 2026',
    isDark: true,
    swatches: ['#131722', '#1e222d', '#26a69a', '#ef5350'],
    tokens: {
      bg: '#131722',
      surface: '#1e222d',
      surfaceAlt: '#262b38',
      ink: '#d1d4dc',
      inkMuted: '#787b86',
      line: '#2a2e39',
      lineStrong: '#3b4151',
      accent: '#2962ff',
      accentInk: '#ffffff',
      accentSoft: 'rgba(41,98,255,0.18)',
      positive: '#26a69a',
      negative: '#ef5350',
      radius: '4px',
      btnRadius: '4px',
      shadow: 'none',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.015em',
      headingWeight: 600,
      heroGlow: 'none',
    },
    designNotes: {
      surface: '专为 8 小时盯盘优化的深海蓝黑（#131722）与 4px 紧凑面板，最大化同屏有效信息量。',
      typography: '所有数字强制 tabular-nums 等宽右对齐，消除实时跳动时的列宽抖动。',
      discipline: '青绿（#26A69A）与朱红（#EF5350）100% 只留给涨跌与状态告警，绝不做装饰。',
    },
    designMdSnippet: `# Style Contract: TradingView Quant Terminal
- Palette: Slate-navy #131722, framed panel #1E222D, divider #2A2E39, neutral ink #D1D4DC.
- Semantics: Strictly reserve #26A69A (positive) and #EF5350 (negative) for deltas/alerts only.
- Density: Compact 4px radius, tabular-nums right-aligned numeric columns, zero decorative blur.`,
  },
  {
    id: 'perplexity',
    name: 'Perplexity · AI 信源研究引擎',
    shortName: 'Perplexity',
    subtitle: '深炭绿调阅读画布、顶部信源卡与内联角标溯源的信任校准界面',
    era: 'AI ANSWER ENGINE · 2026',
    isDark: true,
    swatches: ['#191a1a', '#202222', '#20808d', '#e8e8e6'],
    tokens: {
      bg: '#191a1a',
      surface: '#202222',
      surfaceAlt: '#2a2d2d',
      ink: '#e8e8e6',
      inkMuted: '#9a9e9e',
      line: 'rgba(255,255,255,0.09)',
      lineStrong: 'rgba(255,255,255,0.18)',
      accent: '#20808d',
      accentInk: '#ffffff',
      accentSoft: 'rgba(32,128,141,0.18)',
      positive: '#34d399',
      negative: '#f87171',
      radius: '10px',
      btnRadius: '8px',
      shadow: 'none',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.02em',
      headingWeight: 600,
      heroGlow: 'none',
    },
    designNotes: {
      surface: '低对比深炭底（#191A1A）配柔和灰绿面板（#202222），适合长时间研究与连续阅读。',
      typography: '正文严格限制 62ch 行宽，每个事实陈述后紧跟内联数字角标 [1][2] 供即时核验。',
      discipline: '克制的深青色（#20808D）只用于可点击来源与追问聚焦，把“可验证”做成第一层级 UI。',
    },
    designMdSnippet: `# Style Contract: Perplexity Citation Trust
- Surface: Quiet charcoal #191A1A with #202222 source cards and hairline borders.
- Reading measure: Constrain AI answer prose to 62ch with 1.7 line-height.
- Citations: Surface top source cards + clickable inline citation pills [1][2] in #20808D.`,
  },
  {
    id: 'cursor',
    name: 'Cursor · 人机共驾 Inline Diff',
    shortName: 'Cursor',
    subtitle: '极暗代码画布、原地红绿行级 Diff 审阅与逐块 Accept / Reject 控制权',
    era: 'AI CODING IDE · 2026',
    isDark: true,
    swatches: ['#0d0d0e', '#161618', '#38bdf8', '#4ade80'],
    tokens: {
      bg: '#0d0d0e',
      surface: '#151518',
      surfaceAlt: '#1e1e23',
      ink: '#e5e5e7',
      inkMuted: '#8b8b96',
      line: 'rgba(255,255,255,0.08)',
      lineStrong: 'rgba(255,255,255,0.16)',
      accent: '#38bdf8',
      accentInk: '#09111a',
      accentSoft: 'rgba(56,189,248,0.14)',
      positive: '#4ade80',
      negative: '#f87171',
      radius: '8px',
      btnRadius: '6px',
      shadow: 'none',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.02em',
      headingWeight: 600,
      heroGlow: 'none',
    },
    designNotes: {
      surface: '纯粹的编辑器暗底（#0D0D0E），所有视觉重心全部让位于代码内容与红绿变更块。',
      typography: '等宽代码行号 + 清晰的 +N / -M 变更统计与快捷键胶囊（⌘Y Accept / ⌘N Reject）。',
      discipline: '拒绝黑盒整段覆盖，用原地 Inline Diff 把最终采纳控制权牢牢交还给开发者。',
    },
    designMdSnippet: `# Style Contract: Cursor Inline Diff IDE
- Surface: Editor obsidian #0D0D0E, pane #151518, 1px subtle dividers.
- Diff semantics: Soft red removal rows and soft green addition rows with per-hunk Accept/Reject.
- Control: Always show keyboard shortcuts (Cmd+Y / Cmd+N) and +/- line deltas.`,
  },
  {
    id: 'notion',
    name: 'Notion · 静谧块级知识画布',
    shortName: 'Notion',
    subtitle: '零边框暖白纸面、深炭灰墨色与聚焦时浮现的 / 斜杠命令菜单',
    era: 'BLOCK WORKSPACE · 2026',
    isDark: false,
    swatches: ['#ffffff', '#f7f6f3', '#37352f', '#e16259'],
    tokens: {
      bg: '#ffffff',
      surface: '#f7f6f3',
      surfaceAlt: '#efeee9',
      ink: '#37352f',
      inkMuted: '#787774',
      line: 'rgba(55,53,47,0.10)',
      lineStrong: 'rgba(55,53,47,0.22)',
      accent: '#e16259',
      accentInk: '#ffffff',
      accentSoft: 'rgba(225,98,89,0.10)',
      positive: '#2f7d57',
      negative: '#e16259',
      radius: '6px',
      btnRadius: '5px',
      shadow: '0 8px 24px rgba(15,15,15,0.08), 0 0 0 1px rgba(15,15,15,0.06)',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.025em',
      headingWeight: 700,
      heroGlow: 'none',
    },
    designNotes: {
      surface: '几乎隐形的工具栏与纯净白纸画布（#FFFFFF / #F7F6F3），让新手 3 秒直接开始打字。',
      typography: '温和的深炭灰（#37352F）取代生硬纯黑，行距舒适、块级层级清晰。',
      discipline: '把复杂能力（表格、Callout、数据库）藏在 / 斜杠浮窗后，实现极低冷启动门槛。',
    },
    designMdSnippet: `# Style Contract: Notion Calm Block Canvas
- Surface: Pure #FFFFFF writing sheet, #F7F6F3 subtle sidebar/callout, #37352F soft charcoal ink.
- Progressive complexity: Keep top chrome invisible; expose power blocks via / slash menu.
- Restraint: Minimal borders and muted coral (#E16259) strictly for active callouts/tags.`,
  },
  {
    id: 'figma',
    name: 'Figma · 无限画布与属性检视器',
    shortName: 'Figma',
    subtitle: '深灰专业画布、多人实时光标与 220px 上下文感知右侧检视栏',
    era: 'MULTIPLAYER CANVAS · 2026',
    isDark: true,
    swatches: ['#1e1e1e', '#2c2c2c', '#0d99ff', '#ffffff'],
    tokens: {
      bg: '#1e1e1e',
      surface: '#2c2c2c',
      surfaceAlt: '#383838',
      ink: '#ffffff',
      inkMuted: '#b3b3b3',
      line: 'rgba(255,255,255,0.10)',
      lineStrong: 'rgba(255,255,255,0.20)',
      accent: '#0d99ff',
      accentInk: '#ffffff',
      accentSoft: 'rgba(13,153,255,0.18)',
      positive: '#14ae5c',
      negative: '#f24822',
      radius: '6px',
      btnRadius: '5px',
      shadow: 'none',
      headingFont: FONT_SANS,
      bodyFont: FONT_SANS,
      monoFont: FONT_MONO,
      headingTracking: '-0.015em',
      headingWeight: 600,
      heroGlow: 'none',
    },
    designNotes: {
      surface: '中性深灰画布（#1E1E1E）与 #2C2C2C 紧凑属性栏，绝不干扰画布内作品的真实色彩判断。',
      typography: '极紧凑的 11px 参数标签（X / Y / W / H / R）与等宽数值框，高效且秩序井然。',
      discipline: '选中态蓝框（#0D99FF）+ 尺寸标尺 + 上下文检视器，只显示当前选中对象需要的参数。',
    },
    designMdSnippet: `# Style Contract: Figma Canvas & Inspector
- Surface: Color-neutral #1E1E1E canvas with compact #2C2C2C 220px right inspector.
- Selection: Crisp 1px #0D99FF bounding box with corner handles and live dimension pill.
- Density: Compact 11px parameter labels and tabular-nums inputs that adapt to selection context.`,
  },
];

export const STYLE_DEMO_MAP: Record<StyleDemoId, StyleDemoSpec> = Object.fromEntries(
  STYLE_DEMOS.map((s) => [s.id, s])
) as Record<StyleDemoId, StyleDemoSpec>;
