import React, { useEffect, useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  INITIAL_VAULT_ITEMS,
  type VaultCategory,
  type VaultItem,
} from '../data/vaultItems';
import { STYLE_DEMO_MAP, type StyleDemoId } from '../data/styleDemos';

type FilterTab = 'all' | VaultCategory | 'saved';

const SAVED_KEY = 'ai_design_studio_vault_saved_v1';
const CUSTOM_KEY = 'ai_design_studio_vault_custom_v1';

const VAULT_TO_DEMO_STYLE: Record<string, StyleDemoId> = {
  linear: 'linear',
  stripe: 'stripe',
  raycast: 'raycast',
  perplexity: 'linear',
  notion: 'editorial',
  superhuman: 'linear',
  figma: 'raycast',
  tldraw: 'vercel',
  cursor: 'linear',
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
  'laws-of-ux': 'linear',
  mobbin: 'stripe',
  'w3c-dtcg': 'tradingview',
  'shreyas-product': 'editorial',
};

interface Props {
  demoBaseUrl?: string;
}

export default function InspirationVault({ demoBaseUrl = '/demo' }: Props) {
  const [tab, setTab] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [customItems, setCustomItems] = useState<VaultItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);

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

  function toggleSave(id: string) {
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

  function handleAdd(e: React.FormEvent) {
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Filter + Search + Actions Toolbar */}
      <div className="card" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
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
              导出收藏为 Markdown
            </button>
            <button type="button" className="btn primary" onClick={() => setShowAdd((v) => !v)}>
              {showAdd ? '收起录入' : '+ 录入我的灵感'}
            </button>
          </div>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索产品名、关键词、设计原则（如：键盘、留白、Diff、信任、出版、量化）..."
          style={{
            width: '100%',
            padding: '9px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--line-strong)',
            background: 'var(--bg)',
            color: 'var(--ink)',
            fontSize: 13.5,
          }}
        />
      </div>

      {/* Add Custom Inspiration Form (3-Line Method) */}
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

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>0 MATCHING SPECIMENS</div>
          <h3 style={{ marginTop: 8 }}>当前筛选下暂无条目</h3>
          <p style={{ marginTop: 6 }}>可以清空搜索词，或点击右上角“+ 录入我的灵感”添加自己的三行拆解。</p>
          <div style={{ marginTop: 14 }}>
            <button type="button" className="btn" onClick={() => { setTab('all'); setQuery(''); }}>重置筛选</button>
          </div>
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((item) => {
            const isSaved = !!savedIds[item.id];
            const demoStyleId: StyleDemoId = VAULT_TO_DEMO_STYLE[item.id] || 'editorial';
            const demoSpec = STYLE_DEMO_MAP[demoStyleId];
            const dt = demoSpec.tokens;
            const demoHref = `${demoBaseUrl}?style=${demoStyleId}`;

            return (
              <article
                key={item.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                  padding: 20,
                }}
              >
                <div>
                  {/* Live Mini Visual Style Specimen Preview */}
                  <a
                    href={demoHref}
                    title={`以「${demoSpec.shortName}」风格打开完整实景 Demo`}
                    style={{
                      display: 'block',
                      borderRadius: 8,
                      overflow: 'hidden',
                      border: `1px solid ${dt.lineStrong}`,
                      background: dt.bg,
                      backgroundImage: dt.heroGlow !== 'none' ? dt.heroGlow : undefined,
                      color: dt.ink,
                      marginBottom: 14,
                      textDecoration: 'none',
                    }}
                  >
                    {/* Mini top bar */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '6px 10px',
                        borderBottom: `1px solid ${dt.line}`,
                        fontSize: 9.5,
                        fontFamily: dt.monoFont,
                        color: dt.inkMuted,
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <span style={{ width: 6, height: 6, borderRadius: dt.btnRadius, background: dt.accent }} />
                        <span>{item.name}</span>
                      </span>
                      <span style={{ color: dt.accent }}>实景 Demo →</span>
                    </div>

                    {/* Mini UI wireframe with real surface/ink/radius/accent */}
                    <div style={{ padding: '12px 12px 11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontFamily: dt.headingFont,
                            fontSize: 13.5,
                            fontWeight: dt.headingWeight,
                            letterSpacing: dt.headingTracking,
                            color: dt.ink,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.domain}
                        </div>
                        <div style={{ display: 'flex', gap: 6, marginTop: 7 }}>
                          <span
                            style={{
                              padding: '3px 8px',
                              borderRadius: dt.btnRadius,
                              background: dt.accent,
                              color: dt.accentInk,
                              fontSize: 9.5,
                              fontFamily: dt.uppercaseLabels ? dt.monoFont : dt.bodyFont,
                            }}
                          >
                            Primary CTA
                          </span>
                          <span
                            style={{
                              padding: '3px 8px',
                              borderRadius: dt.btnRadius,
                              background: dt.surface,
                              color: dt.inkMuted,
                              border: `1px solid ${dt.lineStrong}`,
                              fontSize: 9.5,
                              fontFamily: dt.monoFont,
                            }}
                          >
                            {dt.radius}
                          </span>
                        </div>
                      </div>

                      {/* Mini Bento / Metric Blocks */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, width: 108, flexShrink: 0 }}>
                        <div style={{ padding: '6px 7px', borderRadius: dt.radius, background: dt.surface, border: `1px solid ${dt.line}` }}>
                          <div style={{ fontFamily: dt.monoFont, fontSize: 10, fontWeight: 600, color: dt.ink }}>99.9%</div>
                          <div style={{ fontSize: 8.5, color: dt.positive, fontFamily: dt.monoFont }}>+14%</div>
                        </div>
                        <div style={{ padding: '6px 7px', borderRadius: dt.radius, background: dt.surfaceAlt, border: `1px solid ${dt.line}` }}>
                          <div style={{ fontFamily: dt.monoFont, fontSize: 10, fontWeight: 600, color: dt.ink }}>38ms</div>
                          <div style={{ fontSize: 8.5, color: dt.inkMuted, fontFamily: dt.monoFont }}>P95</div>
                        </div>
                      </div>
                    </div>
                  </a>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <span className="card-num">
                      {CATEGORY_LABELS[item.category].split(' · ')[0]} · {item.domain.toUpperCase()}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      {item.swatches.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: 3,
                            background: hex,
                            border: '1px solid rgba(128,128,128,0.32)',
                            display: 'inline-block',
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginTop: 8 }}>
                    <h3 style={{ margin: 0, fontSize: 18 }}>
                      {item.url ? (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', textDecorationColor: 'var(--line-strong)', textUnderlineOffset: 4 }}>
                          {item.name} ↗
                        </a>
                      ) : (
                        item.name
                      )}
                    </h3>
                    <button
                      type="button"
                      onClick={() => toggleSave(item.id)}
                      className={`tag ${isSaved ? 'accent' : ''}`}
                      style={{ cursor: 'pointer' }}
                    >
                      {isSaved ? '已收藏' : '收藏'}
                    </button>
                  </div>

                  <p style={{ marginTop: 5, fontSize: 13.5, color: 'var(--ink-secondary)' }}>{item.tagline}</p>

                  {/* Structured 3-Line Teardown */}
                  <div
                    style={{
                      marginTop: 12,
                      paddingTop: 12,
                      borderTop: '1px solid var(--line)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                      fontSize: 13,
                    }}
                  >
                    <div>
                      <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)', marginRight: 6 }}>SEE</span>
                      <span style={{ color: 'var(--ink-secondary)' }}>{item.whatISee}</span>
                    </div>
                    <div>
                      <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)', marginRight: 6 }}>WHY</span>
                      <span style={{ color: 'var(--ink-secondary)' }}>{item.whyItWorks}</span>
                    </div>
                    <div style={{ padding: '8px 10px', borderRadius: 6, background: 'var(--bg)', border: '1px solid var(--line)', marginTop: 2 }}>
                      <span className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--accent-ink)', fontWeight: 600, marginRight: 6 }}>STEAL</span>
                      <strong style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink)' }}>{item.ruleToSteal}</strong>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, paddingTop: 12, borderTop: '1px solid var(--line)' }}>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    {item.tags.map((t) => (
                      <span key={t} className="tag" style={{ fontSize: 10 }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <a
                      href={demoHref}
                      className="btn"
                      style={{ padding: '5px 10px', fontSize: 12 }}
                    >
                      实景 Demo →
                    </a>
                    <button
                      type="button"
                      className="btn"
                      style={{ padding: '5px 10px', fontSize: 12 }}
                      onClick={() =>
                        (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(
                          item.aiPrompt,
                          `已复制「${item.name}」的 AI 参考指令`
                        )
                      }
                    >
                      复制 AI 指令
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
