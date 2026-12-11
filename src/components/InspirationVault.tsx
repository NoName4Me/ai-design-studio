import { lazy, Suspense, useEffect, useMemo, useState, type FormEvent, type MouseEvent } from 'react';
import {
  CATEGORY_LABELS,
  INITIAL_VAULT_ITEMS,
  type VaultCategory,
  type VaultItem,
} from '../data/vaultItems';
import {
  PAGE_ARCHETYPES,
  STYLE_DEMO_MAP,
  type PageArchetypeId,
  type StyleDemoId,
} from '../data/styleDemos';
import { MiniSpecimenCanvas } from './MiniSpecimenCanvas';

const FullStyleReplica = lazy(() => import('./FullStyleReplica'));

type FilterTab = 'all' | VaultCategory | 'saved';

const SAVED_KEY = 'ai_design_studio_vault_saved_v1';
const CUSTOM_KEY = 'ai_design_studio_vault_custom_v1';

const VAULT_TO_DEMO_STYLE: Record<string, StyleDemoId> = {
  linear: 'linear',
  stripe: 'stripe',
  raycast: 'raycast',
  perplexity: 'perplexity',
  notion: 'notion',
  superhuman: 'linear',
  figma: 'figma',
  tldraw: 'figma',
  cursor: 'cursor',
  framer: 'vercel',
  'rauno-craft': 'vercel',
  'emil-animations': 'vercel',
  'stripe-press': 'editorial',
  aesop: 'aesop',
  'teenage-engineering': 'teenage',
  'vercel-geist': 'vercel',
  kinfolk: 'editorial',
  tradingview: 'tradingview',
  'dieter-rams': 'teenage',
  'muji-hara': 'aesop',
  'laws-of-ux': 'perplexity',
  mobbin: 'stripe',
  'w3c-dtcg': 'tradingview',
  'shreyas-product': 'editorial',
};

export default function InspirationVault() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [gridView, setGridView] = useState<PageArchetypeId>('landing');
  const [query, setQuery] = useState('');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [customItems, setCustomItems] = useState<VaultItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);

  // Full-screen Inspector Modal state (when user clicks any gallery card)
  const [activeItem, setActiveItem] = useState<VaultItem | null>(null);
  const [modalView, setModalView] = useState<PageArchetypeId>('landing');
  const [modalXray, setModalXray] = useState(false);
  const [modalCompact, setModalCompact] = useState(false);

  // Add-your-own form state (3-line teardown method)
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<VaultCategory>('product');
  const [whatISee, setWhatISee] = useState('');
  const [whyItWorks, setWhyItWorks] = useState('');
  const [ruleToSteal, setRuleToSteal] = useState('');

  useEffect(() => {
    try {
      const s = localStorage.getItem(SAVED_KEY);
      if (s) setSavedIds(JSON.parse(s));
      const c = localStorage.getItem(CUSTOM_KEY);
      if (c) setCustomItems(JSON.parse(c));
    } catch {
      // ignore storage errors
    }
  }, []);

  // Close modal with Escape key
  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem]);

  const allItems = useMemo(() => [...customItems, ...INITIAL_VAULT_ITEMS], [customItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (tab === 'saved' && !savedIds[item.id]) return false;
      if (tab !== 'all' && tab !== 'saved' && item.category !== tab) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.tagline} ${item.domain} ${item.whatISee} ${item.whyItWorks} ${item.ruleToSteal} ${item.tags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allItems, tab, query, savedIds]);

  function openInspector(item: VaultItem) {
    setActiveItem(item);
    setModalView(gridView);
    setModalXray(false);
    setModalCompact(false);
  }

  function toggleSave(id: string, e?: MouseEvent) {
    if (e) e.stopPropagation();
    setSavedIds((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !ruleToSteal.trim()) return;
    const item: VaultItem = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      tagline: whatISee.trim() || '自定义收藏标杆',
      category,
      domain: 'Personal Collection',
      url: url.trim() || '',
      swatches: ['#f5f3ec', '#161513', '#b84222', '#1d4e6e'],
      whatISee: whatISee.trim() || '（待补充观察）',
      whyItWorks: whyItWorks.trim() || '（待补充原理）',
      ruleToSteal: ruleToSteal.trim(),
      aiPrompt: `参考 ${name.trim()} 的设计原则：${ruleToSteal.trim()}`,
      tags: ['我的采集', CATEGORY_LABELS[category].split(' · ')[0]],
      isCustom: true,
    };
    const next = [item, ...customItems];
    setCustomItems(next);
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setName('');
    setUrl('');
    setWhatISee('');
    setWhyItWorks('');
    setRuleToSteal('');
    setShowAdd(false);
    (window as unknown as { studioToast?: (m: string) => void }).studioToast?.('已收录到你的本地灵感库');
  }

  function exportSavedMarkdown() {
    const picked = allItems.filter((i) => savedIds[i.id] || i.isCustom);
    const list = picked.length ? picked : filtered;
    const md = [
      '# My Design & Product Inspiration Vault',
      '',
      ...list.map(
        (i) =>
          `## ${i.name} (${i.domain})\n- **URL**: ${i.url}\n- **看到了什么**: ${i.whatISee}\n- **为什么成立**: ${i.whyItWorks}\n- **可偷规则**: ${i.ruleToSteal}\n- **AI 指令**: ${i.aiPrompt}\n`
      ),
    ].join('\n');
    (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(
      md,
      `已导出 ${list.length} 条灵感拆解为 Markdown`
    );
  }

  const savedCount = Object.values(savedIds).filter(Boolean).length;
  const activeStyleId: StyleDemoId = activeItem ? VAULT_TO_DEMO_STYLE[activeItem.id] || 'editorial' : 'linear';
  const activeSpec = STYLE_DEMO_MAP[activeStyleId];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Unified Gallery Toolbar: Category + Live Page-Archetype Switcher + Search */}
      <div className="card" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Row 1: Category Filter + Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div className="pill-group">
            <button type="button" className={`pill ${tab === 'all' ? 'active' : ''}`} onClick={() => setTab('all')}>
              全部 ({allItems.length})
            </button>
            {(Object.keys(CATEGORY_LABELS) as VaultCategory[]).map((k) => {
              const count = allItems.filter((i) => i.category === k).length;
              return (
                <button key={k} type="button" className={`pill ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>
                  {CATEGORY_LABELS[k].split(' · ')[0]} ({count})
                </button>
              );
            })}
            <button type="button" className={`pill ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>
              我的收藏 ({savedCount})
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn" onClick={exportSavedMarkdown}>
              导出 Markdown
            </button>
            <button type="button" className="btn primary" onClick={() => setShowAdd((v) => !v)}>
              {showAdd ? '收起录入' : '+ 录入我的灵感'}
            </button>
          </div>
        </div>

        {/* Row 2: Live Grid Page-Archetype Switcher (Compare all styles across same page type!) + Search */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            paddingTop: 12,
            borderTop: '1px solid var(--line)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)', marginRight: 4 }}>
              宫格对比形态
            </span>
            {PAGE_ARCHETYPES.map((arch) => (
              <button
                key={arch.id}
                type="button"
                className={`pill ${gridView === arch.id ? 'active' : ''}`}
                onClick={() => setGridView(arch.id)}
              >
                {arch.label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索标杆、关键词（如：键盘、留白、Diff、出版、量化）..."
            style={{
              flex: '1 1 240px',
              maxWidth: 340,
              padding: '7px 11px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--line-strong)',
              background: 'var(--bg)',
              color: 'var(--ink)',
              fontSize: 13,
            }}
          />
        </div>
      </div>

      {/* Add Custom Inspiration Form */}
      {showAdd && (
        <form onSubmit={handleAdd} className="card" style={{ padding: 22, background: 'var(--surface)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div className="kicker">3-LINE TEARDOWN CAPTURE</div>
            <h3 style={{ margin: '4px 0 0' }}>用“三行拆解法”收录你发现的好产品或好设计</h3>
          </div>

          <div className="grid-3" style={{ gap: 10 }}>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="产品/作品名（如：Arc Browser）"
              style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as VaultCategory)}
              style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
            >
              {(Object.keys(CATEGORY_LABELS) as VaultCategory[]).map((k) => (
                <option key={k} value={k}>{CATEGORY_LABELS[k]}</option>
              ))}
            </select>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="官方链接（可选）"
              style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
            />
          </div>

          <input
            type="text"
            value={whatISee}
            onChange={(e) => setWhatISee(e.target.value)}
            placeholder="第 1 行 · 我看到了什么（具体的布局、交互或视觉细节）"
            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />
          <input
            type="text"
            value={whyItWorks}
            onChange={(e) => setWhyItWorks(e.target.value)}
            placeholder="第 2 行 · 它为什么成立（解决了什么心理摩擦或业务问题）"
            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />
          <input
            type="text"
            required
            value={ruleToSteal}
            onChange={(e) => setRuleToSteal(e.target.value)}
            placeholder="第 3 行 · 我要偷哪条硬规则（必填，可直接转成 DESIGN.md 约束）"
            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" className="btn" onClick={() => setShowAdd(false)}>取消</button>
            <button type="submit" className="btn primary">保存到本地灵感库</button>
          </div>
        </form>
      )}

      {/* 3-Column Visual Gallery Grid */}
      {filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>0 MATCHING SPECIMENS</div>
          <h3 style={{ marginTop: 8 }}>当前筛选下暂无条目</h3>
          <div style={{ marginTop: 14 }}>
            <button type="button" className="btn" onClick={() => { setTab('all'); setQuery(''); }}>重置筛选</button>
          </div>
        </div>
      ) : (
        <div className="grid-3" style={{ gap: 18 }}>
          {filtered.map((item) => {
            const isSaved = !!savedIds[item.id];
            const styleId: StyleDemoId = VAULT_TO_DEMO_STYLE[item.id] || 'editorial';

            return (
              <article
                key={item.id}
                className="card card-link"
                onClick={() => openInspector(item)}
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  {/* Live Bespoke Mini Visual Canvas (Reacts to gridView!) */}
                  <MiniSpecimenCanvas styleId={styleId} archetype={gridView} />

                  {/* Clean Editorial Card Metadata */}
                  <div style={{ padding: '14px 16px 12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span className="card-num" style={{ fontSize: 10 }}>
                        {CATEGORY_LABELS[item.category].split(' · ')[0]} · {item.domain}
                      </span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {item.swatches.map((hex) => (
                          <span
                            key={hex}
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: 2,
                              background: hex,
                              border: '1px solid rgba(128,128,128,0.32)',
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
                      <h3 style={{ margin: 0, fontSize: 16.5 }}>{item.name}</h3>
                      <button
                        type="button"
                        onClick={(e) => toggleSave(item.id, e)}
                        className={`tag ${isSaved ? 'accent' : ''}`}
                        style={{ cursor: 'pointer', fontSize: 10 }}
                      >
                        {isSaved ? '已收藏' : '收藏'}
                      </button>
                    </div>

                    <p style={{ marginTop: 5, fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
                      {item.tagline}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    padding: '10px 16px',
                    borderTop: '1px solid var(--line)',
                    background: 'var(--bg)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 11.5,
                  }}
                >
                  <span style={{ color: 'var(--accent-ink)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '68%' }}>
                    STEAL · {item.ruleToSteal}
                  </span>
                  <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--ink)', flexShrink: 0 }}>
                    展开实景 →
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full-Screen Detail & Multi-Archetype Inspector Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveItem(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(12, 12, 11, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(10px, 2vw, 20px)',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 1120,
              maxHeight: '92vh',
              overflowY: 'auto',
              background: 'var(--bg)',
              border: '1px solid var(--line-strong)',
              borderRadius: 14,
              boxShadow: '0 32px 80px rgba(0,0,0,0.45)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Inspector Header */}
            <div
              style={{
                position: 'sticky',
                top: 0,
                zIndex: 10,
                background: 'var(--surface)',
                borderBottom: '1px solid var(--line)',
                padding: '14px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                  <h2 style={{ margin: 0, fontSize: 20 }}>{activeItem.name}</h2>
                  <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>
                    {activeItem.domain} · 对应风格：{activeSpec.shortName}
                  </span>
                  {activeItem.url && (
                    <a
                      href={activeItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 12, color: 'var(--accent-ink)', textDecoration: 'underline' }}
                    >
                      访问官网 ↗
                    </a>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <button
                    type="button"
                    className="btn"
                    style={{ padding: '5px 11px', fontSize: 12 }}
                    onClick={() =>
                      (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(
                        `${activeSpec.designMdSnippet}\n\n# Product Rule to Steal (${activeItem.name})\n- ${activeItem.ruleToSteal}`,
                        `已复制「${activeItem.name}」的 DESIGN.md 风格与产品契约`
                      )
                    }
                  >
                    复制 DESIGN.md 契约
                  </button>
                  <button
                    type="button"
                    className="btn"
                    style={{ padding: '5px 11px', fontSize: 12 }}
                    onClick={() => setActiveItem(null)}
                  >
                    关闭 (Esc)
                  </button>
                </div>
              </div>

              {/* Archetype + X-Ray + Viewport Switcher inside Inspector */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div className="pill-group">
                  {PAGE_ARCHETYPES.map((arch) => (
                    <button
                      key={arch.id}
                      type="button"
                      className={`pill ${modalView === arch.id ? 'active' : ''}`}
                      onClick={() => setModalView(arch.id)}
                    >
                      {arch.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className={`pill ${modalXray ? 'active' : ''}`}
                    onClick={() => setModalXray((v) => !v)}
                  >
                    {modalXray ? '收起 X-Ray 基因' : 'X-Ray 风格基因'}
                  </button>
                  <button
                    type="button"
                    className={`pill ${modalCompact ? 'active' : ''}`}
                    onClick={() => setModalCompact((v) => !v)}
                  >
                    {modalCompact ? '切回桌面全宽' : '窄屏 430px'}
                  </button>
                </div>
              </div>
            </div>

            {/* Inspector Body */}
            <div style={{ padding: 'clamp(14px, 2.2vw, 22px)', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Optional X-Ray Token Strip */}
              {modalXray && (
                <div className="card" style={{ padding: '14px 18px', background: 'var(--surface)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, fontSize: 12.5 }}>
                  <div>
                    <div className="font-mono-tech" style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>01 · 表面与层级</div>
                    <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{activeSpec.designNotes.surface}</div>
                  </div>
                  <div>
                    <div className="font-mono-tech" style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>02 · 排版与密度</div>
                    <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{activeSpec.designNotes.typography}</div>
                  </div>
                  <div>
                    <div className="font-mono-tech" style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 4 }}>03 · 色彩与克制纪律</div>
                    <div style={{ color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{activeSpec.designNotes.discipline}</div>
                  </div>
                </div>
              )}

              {/* Full Interactive Bespoke Style Replica (Lazy-Loaded) */}
              <Suspense
                fallback={
                  <div
                    className="card"
                    style={{
                      minHeight: 360,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      background: 'var(--surface)',
                    }}
                  >
                    <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>
                      LOADING SPECIMEN ENGINE · {activeSpec.shortName.toUpperCase()}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>正在按需加载全尺寸交互实景...</div>
                  </div>
                }
              >
                <FullStyleReplica styleId={activeStyleId} archetype={modalView} compact={modalCompact} />
              </Suspense>

              {/* Structured 3-Line Teardown + AI Prompt */}
              <div className="card" style={{ padding: '18px 20px', background: 'var(--surface)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                <div>
                  <div className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)', marginBottom: 5 }}>01 · SEE（看到了什么）</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>{activeItem.whatISee}</div>
                </div>
                <div>
                  <div className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)', marginBottom: 5 }}>02 · WHY（为什么成立）</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--ink-secondary)' }}>{activeItem.whyItWorks}</div>
                </div>
                <div style={{ padding: '10px 12px', borderRadius: 8, background: 'var(--bg)', border: '1px solid var(--line)' }}>
                  <div className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--accent-ink)', fontWeight: 600, marginBottom: 5 }}>03 · STEAL（要偷的硬规则）</div>
                  <div style={{ fontSize: 13, lineHeight: 1.55, fontWeight: 600, color: 'var(--ink)' }}>{activeItem.ruleToSteal}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
