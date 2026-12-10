import React, { useState } from 'react';

type Tier = 'L' | 'N' | 'O';

interface FeatureItem {
  id: string;
  name: string;
  tier: Tier;
}

const INITIAL_ITEMS: FeatureItem[] = [
  { id: '1', name: '核心任务首屏 5 秒冷启动激活流', tier: 'L' },
  { id: '2', name: 'AI 不可逆写操作的爆炸半径审批卡', tier: 'L' },
  { id: '3', name: '常规团队成员邀请与角色列表', tier: 'N' },
  { id: '4', name: '花哨的 12 套自定义主题皮肤编辑器', tier: 'O' },
];

const TIER_META: Record<Tier, { label: string; desc: string; tag: string }> = {
  L: { label: 'L · Leverage 高杠杆', desc: '投入 10x 审美与交互打磨，直接决定口碑与留存', tag: 'accent' },
  N: { label: 'N · Neutral 中性项', desc: '采用成熟标准模式做到清晰无 Bug 即可，不恋战', tag: 'signal' },
  O: { label: 'O · Overhead 杂项/砍掉', desc: '移入 Anti-Goals 反目标清单，第一版坚决不做', tag: '' },
};

export default function ProductSenseWorkbench() {
  const [items, setItems] = useState<FeatureItem[]>(INITIAL_ITEMS);
  const [newName, setNewName] = useState('');
  const [productName, setProductName] = useState('AI 路由与成本治理台');
  const [coreJob, setCoreJob] = useState('让研发负责人在 3 分钟内看清 API 账单失控点，并一键把 70% 简单请求安全分流到轻量模型');
  const [failure1, setFailure1] = useState('用户配完分流规则但不敢开，因为看不到“质量有没有掉”的基线对比。');
  const [failure2, setFailure2] = useState('首次接入 API Key 步骤太长，新用户在 2 分钟内放弃离开。');

  function addItem(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    setItems((prev) => [...prev, { id: String(Date.now()), name: trimmed, tier: 'N' }]);
    setNewName('');
  }

  function setTier(id: string, tier: Tier) {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, tier } : it)));
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  const lList = items.filter((i) => i.tier === 'L');
  const nList = items.filter((i) => i.tier === 'N');
  const oList = items.filter((i) => i.tier === 'O');

  const specOutput = `# PRODUCT BRIEF · ${productName}

## 1. Core Job-to-be-Done (核心任务)
${coreJob}

## 2. LNO Prioritization (资源与打磨杠杆分配)
### Leverage (10x 工艺打磨 — 决定产品成败)
${lList.length ? lList.map((i) => `- ${i.name}`).join('\n') : '- (请至少明确 1–2 个高杠杆核心体验)'}

### Neutral (标准模式 — 清晰可用即可)
${nList.length ? nList.map((i) => `- ${i.name}`).join('\n') : '- (无)'}

### Anti-Goals / Overhead (本期刻意不做，防止范围蔓延)
${oList.length ? oList.map((i) => `- NOT BUILDING: ${i.name}`).join('\n') : '- (请至少写下 1 个刻意不做的诱惑功能)'}

## 3. Pre-mortem (事前验尸：假设上线 3 个月失败了，最可能死在哪？)
1. ${failure1}
2. ${failure2}

## 4. State Completeness Gate
Every Leverage flow MUST cover: Ideal, Empty, Loading, Partial, Error, Offline, Extreme, Permission, Destructive.`;

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div className="card-num">STEP 01 · LNO LEVERAGE TRIAGE</div>
          <h3 style={{ marginTop: 4 }}>别平均用力：用 LNO 给需求分级</h3>
          <p style={{ fontSize: 13.5, marginTop: 4 }}>
            平庸产品把每个页面都做成 60 分；顶级产品敢于把 Overhead 直接砍进 Anti-Goals，把全部审美与工程算力押在 2 个 Leverage 体验上。
          </p>
        </div>

        <form onSubmit={addItem} style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="输入一个功能或界面需求，按回车加入分级..."
            style={{
              flex: 1,
              padding: '8px 11px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--line-strong)',
              background: 'var(--bg)',
              color: 'var(--ink)',
              fontSize: 13,
            }}
          />
          <button type="submit" className="btn">添加</button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--line)',
                background: 'var(--bg)',
              }}
            >
              <span style={{ fontSize: 13.5 }}>{item.name}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                {(['L', 'N', 'O'] as Tier[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(item.id, t)}
                    className={`pill ${item.tier === t ? 'active' : ''}`}
                    style={{ padding: '3px 9px', fontSize: 11.5 }}
                    title={TIER_META[t].desc}
                  >
                    {t}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label="删除"
                  style={{ border: 0, background: 'transparent', color: 'var(--muted)', cursor: 'pointer', padding: '0 4px', fontSize: 14 }}
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ paddingTop: 14, borderTop: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="card-num">STEP 02 · PRE-MORTEM 事前验尸</div>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            aria-label="产品名称"
            style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />
          <textarea
            rows={2}
            value={coreJob}
            onChange={(e) => setCoreJob(e.target.value)}
            aria-label="核心任务"
            style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />
          <input
            type="text"
            value={failure1}
            onChange={(e) => setFailure1(e.target.value)}
            aria-label="失败预演 1"
            style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />
          <input
            type="text"
            value={failure2}
            onChange={(e) => setFailure2(e.target.value)}
            aria-label="失败预演 2"
            style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', color: 'var(--ink)', fontSize: 13 }}
          />
        </div>
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div className="card-num">GENERATED PRODUCT SPEC</div>
            <h3 style={{ marginTop: 4 }}>可直接放进仓库的产品取舍契约</h3>
          </div>
          <button
            type="button"
            className="btn primary"
            onClick={() => (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(specOutput, '已复制产品取舍契约（LNO + Anti-Goals + Pre-mortem）')}
          >
            一键复制 Markdown
          </button>
        </div>

        <div className="grid-3" style={{ gap: 10 }}>
          {(['L', 'N', 'O'] as Tier[]).map((t) => {
            const count = items.filter((i) => i.tier === t).length;
            return (
              <div key={t} style={{ padding: 12, borderRadius: 6, border: '1px solid var(--line)', background: 'var(--bg)' }}>
                <span className={`tag ${TIER_META[t].tag}`}>{TIER_META[t].label}</span>
                <div className="font-mono-tech tabular" style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{count}</div>
              </div>
            );
          })}
        </div>

        <pre className="code-block">{specOutput}</pre>
      </div>
    </div>
  );
}
