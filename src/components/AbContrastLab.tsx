import React, { useState } from 'react';

type CaseKey = 'saas' | 'telemetry' | 'agent' | 'empty';
type ViewMode = 'split' | 'slop' | 'craft';

interface Critique {
  tag: string;
  title: string;
  body: string;
}

const CRITIQUES: Record<CaseKey, { label: string; promptFix: string; items: Critique[] }> = {
  saas: {
    label: '场景 01 · SaaS 方案与行动卡',
    promptFix: '去掉紫蓝渐变背景、多余彩色徽章与嵌套半透明卡片；改为中性纸面底色 + 1px 细线分隔 + 双栏量化规格表 + 单一主 CTA 按钮。',
    items: [
      { tag: '01 · 色彩克制', title: '消灭紫蓝霓虹渐变与彩色投影', body: '默认版把整块卡片铺满高饱和紫粉渐变并叠加发光投影，文字对比度下降、主按钮反而不突出。精修版回归 90/9/1 中性纸面与 1px 细线。' },
      { tag: '02 · 信息降噪', title: '删掉 4 个自嗨徽章，用量化指标说话', body: '把“AI Powered / Next-Gen Magic”替换成工程师关心的真实规格（120 req/min、90% 缓存折扣），并左右对齐提升扫读速度。' },
      { tag: '03 · 容器纪律', title: '拒绝“卡片里再套两个半透明卡片”', body: '用上下 1px 分隔线和一致的 16px 垂直节奏替代嵌套容器，视觉边界减少 60%，页面立刻拥有出版物般的呼吸感。' },
    ],
  },
  telemetry: {
    label: '场景 02 · 量化与算力监控终端',
    promptFix: '取消彩虹多色大卡片；改为暗墨等宽表格，主数值统一中性亮白，开启 tabular-nums 右对齐，仅在 Delta 变化列使用语义色。',
    items: [
      { tag: '01 · 信号与噪声', title: '把颜色留给异常，而不是每个数字涂彩虹色', body: '默认版 4 个指标用了 6 种高饱和色，眼睛根本不知道哪里出事了。精修版主数值统一中性亮白，只在 Delta 列用语义色标出波动。' },
      { tag: '02 · 等宽对齐', title: 'tabular-nums + 右对齐数值列', body: '用紧致的表格行、等宽数字、统一小数位与右对齐，扫描 4 组数据与变化率只需 0.5 秒。' },
      { tag: '03 · 基线对比', title: '补充 Delta 增量与采样窗口', body: '单看 412 ms 不知道算快还是慢；加上 +38 ms 增量列与 15s 采样窗口，才是真正可决策的工程仪表盘。' },
    ],
  },
  agent: {
    label: '场景 03 · AI Agent 高危审批卡',
    promptFix: '不要把生产写操作和原始 JSON 塞在纯文本聊天里；改为显式审批卡，第一层展示目标库与爆炸半径，用红绿语义 Diff 替代 JSON，并用物理隔离按钮替代回复 yes/no。',
    items: [
      { tag: '01 · 风险可见性', title: '把爆炸半径提炼到视觉第一层', body: '精修版把不可逆标签、目标库、爆炸半径单独前置，大幅降低审批疲劳下的误操作率。' },
      { tag: '02 · Diff 语义化', title: '用结构化 Diff 替代原始 JSON Payload', body: '红绿语义 Diff 一眼看清“删了什么列、有没有先做快照备份”，远胜肉眼解析转义 JSON。' },
      { tag: '03 · 直接操作', title: '物理隔离的“拒绝并附言”与“确认执行”', body: '用明确按钮替代“请回复 yes/no”，并允许在拒绝时原地注入 Steering 转向意见。' },
    ],
  },
  empty: {
    label: '场景 04 · 产品冷启动空状态',
    promptFix: '禁止只写“暂无数据”；用一句话说明核心收益 + 1 个创建主按钮 + 1 个零门槛示例载入按钮，帮助新用户在 5 秒内完成首次激活。',
    items: [
      { tag: '01 · 产品转化', title: '把死胡同变成首步激活引擎', body: '“暂无数据”会把冷启动用户直接劝退；清晰说明创建后的具体收益（节省成本/提速）能立刻建立动机。' },
      { tag: '02 · 零门槛示例', title: '提供“载入示例”消除空白恐惧', body: '先让用户一键看到完整成品的样子，再决定自己动手配置，首日激活率显著高于强迫填表。' },
      { tag: '03 · 视觉克制', title: '去掉廉价矢量大插画', body: '无需堆砌无意义的卡通插图，用虚线结构框、单行元信息与明确主次按钮即可建立专业感。' },
    ],
  },
};

export default function AbContrastLab() {
  const [curCase, setCurCase] = useState<CaseKey>('saas');
  const [view, setView] = useState<ViewMode>('split');
  const [xray, setXray] = useState(false);

  function renderSlop() {
    switch (curCase) {
      case 'saas':
        return (
          <div style={{ width: '100%', maxWidth: 420, borderRadius: 22, padding: 20, background: 'linear-gradient(135deg,#6366f1 0%,#a855f7 55%,#ec4899 100%)', color: '#fff', boxShadow: '0 20px 45px rgba(139,92,246,0.4)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
              {['MOST POPULAR', 'AI POWERED', 'SAVE 40%', 'NEW v4.0'].map((b) => (
                <span key={b} style={{ background: 'rgba(255,255,255,0.24)', border: '1px solid rgba(255,255,255,0.4)', padding: '2px 8px', borderRadius: 999, fontSize: 10.5, fontWeight: 700 }}>{b}</span>
              ))}
            </div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Super Pro AI Enterprise Plan</div>
            <div style={{ fontSize: 12.5, opacity: 0.9, marginBottom: 10 }}>Unlock unlimited next-gen AI magic today!</div>
            <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 14, padding: 12, marginBottom: 10 }}>
              <span style={{ fontSize: 30, fontWeight: 900 }}>$49</span> <span style={{ fontSize: 12 }}>/user/month</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 14, padding: 12, marginBottom: 12, fontSize: 12.5, lineHeight: 1.7 }}>
              <div>+ Unlimited AI Generations &amp; Workflows</div>
              <div>+ 10x Faster Turbo Inference Engine</div>
              <div>+ 24/7 Priority VIP Concierge Support</div>
            </div>
            <button type="button" style={{ width: '100%', padding: 11, border: 0, borderRadius: 999, background: 'linear-gradient(90deg,#facc15,#fb7185)', color: '#111827', fontWeight: 800, fontSize: 13.5 }}>
              Get Started Now &gt;&gt;
            </button>
          </div>
        );
      case 'telemetry':
        return (
          <div style={{ width: '100%', maxWidth: 440, background: '#1e293b', color: '#f8fafc', borderRadius: 18, padding: 16, border: '2px solid #38bdf8' }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#38bdf8', marginBottom: 10 }}>Awesome GPU Cluster Dashboard</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { k: 'H100 UTILIZATION', v: '68.423%', kc: '#c084fc', vc: '#4ade80' },
                { k: 'P99 TTFT LATENCY', v: '412.8 ms', kc: '#fb7185', vc: '#facc15' },
                { k: 'KV CACHE HIT', v: '91.2%', kc: '#38bdf8', vc: '#f472b6' },
                { k: 'ERROR RATE', v: '0.04%', kc: '#34d399', vc: '#f87171' },
              ].map((t) => (
                <div key={t.k} style={{ padding: 12, borderRadius: 12, background: 'linear-gradient(145deg,#334155,#0f172a)', border: '1px solid #818cf8' }}>
                  <div style={{ fontSize: 10.5, color: t.kc }}>{t.k}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: t.vc }}>{t.v}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'agent':
        return (
          <div style={{ width: '100%', maxWidth: 440, background: '#f3f4f6', color: '#1f2937', borderRadius: 16, padding: 16, fontSize: 12.5, lineHeight: 1.5, border: '1px solid #d1d5db' }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>AI Assistant:</div>
            <div>I am about to run a migration on production_orders and modify columns. Raw JSON:</div>
            <pre style={{ background: '#e5e7eb', padding: 8, borderRadius: 6, overflow: 'auto', fontSize: 11, margin: '8px 0' }}>
              {'{"tool":"exec_sql","target":"prod_db","sql":"ALTER TABLE orders DROP COLUMN legacy_tax;","force":true}'}
            </pre>
            <div>Please reply "yes" if you want me to proceed or "no" to cancel!</div>
          </div>
        );
      case 'empty':
        return (
          <div style={{ width: '100%', maxWidth: 420, padding: 36, borderRadius: 12, border: '1px solid var(--line)', background: 'var(--bg)', textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
            暂无数据 (0 rows found)
          </div>
        );
    }
  }

  function renderCraft() {
    switch (curCase) {
      case 'saas':
        return (
          <div style={{ width: '100%', maxWidth: 420, background: 'var(--bg)', border: '1px solid var(--line-strong)', borderRadius: 10, padding: 22, color: 'var(--ink)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', paddingBottom: 12, borderBottom: '1px solid var(--line)' }}>
              <span>STUDIO PLAN · 02</span>
              <span className="tag accent">RECOMMENDED</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '16px 0 6px' }}>
              <strong style={{ fontFamily: 'var(--serif)', fontSize: 36, fontWeight: 500, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>$49</strong>
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>/ seat · billed monthly</span>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)' }}>面向需要稳定吞吐、权限隔离与审计日志的研发团队。</p>
            <ul style={{ listStyle: 'none', padding: '14px 0', margin: '14px 0', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: 'var(--ink-secondary)' }}>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>并发请求配额</span><b className="font-mono-tech tabular" style={{ color: 'var(--ink)' }}>120 req/min</b></li>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>上下文前缀缓存</span><b className="font-mono-tech tabular" style={{ color: 'var(--ink)' }}>90% 折扣命中</b></li>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}><span>企业安全审计</span><b className="font-mono-tech tabular" style={{ color: 'var(--ink)' }}>SSO + 90 天</b></li>
            </ul>
            <button type="button" className="btn primary" style={{ width: '100%', justifyContent: 'center' }}>升级至 Studio 方案</button>
          </div>
        );
      case 'telemetry':
        return (
          <div style={{ width: '100%', maxWidth: 440, background: '#111211', color: '#eeede7', border: '1px solid #2b2c29', borderRadius: 8, overflow: 'hidden', fontFamily: 'var(--mono)', fontVariantNumeric: 'tabular-nums' }}>
            <div style={{ padding: '9px 14px', borderBottom: '1px solid #262724', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#8c8b83' }}>
              <span>CLUSTER · H100-SXM5-08</span>
              <span style={{ color: '#59b884' }}>NOMINAL · 15S</span>
            </div>
            {[
              { k: 'MFU Utilization', v: '68.4%', d: '+4.2%', c: '#59b884' },
              { k: 'P99 TTFT', v: '412 ms', d: '+38 ms', c: '#e0a04f' },
              { k: 'Prefix Cache Hit', v: '91.2%', d: '+1.8%', c: '#59b884' },
              { k: '5xx Error Rate', v: '0.04%', d: '0.00%', c: '#8c8b83' },
            ].map((r) => (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.8fr 0.8fr', padding: '10px 14px', borderBottom: '1px solid #1e1f1d', fontSize: 12.5 }}>
                <span>{r.k}</span>
                <span style={{ textAlign: 'right', fontWeight: 600 }}>{r.v}</span>
                <span style={{ textAlign: 'right', color: r.c }}>{r.d}</span>
              </div>
            ))}
          </div>
        );
      case 'agent':
        return (
          <div style={{ width: '100%', maxWidth: 440, background: 'var(--bg)', border: '1px solid var(--line-strong)', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ padding: '11px 16px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 600 }}>
              <span>高危写操作审批 · exec_sql</span>
              <span className="tag danger">IRREVERSIBLE</span>
            </div>
            <div style={{ padding: '10px 16px', fontSize: 12.5, color: 'var(--ink-secondary)', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--line)' }}>
              <span>目标库：<strong>prod_orders</strong></span>
              <span>爆炸半径：<strong>1 张表 · 不可逆删列</strong></span>
            </div>
            <pre style={{ margin: 0, padding: '12px 16px', background: 'var(--code-bg)', color: 'var(--code-ink)', fontFamily: 'var(--mono)', fontSize: 11.5, lineHeight: 1.6 }}>
              <span style={{ color: '#f87171' }}>- COLUMN legacy_tax DECIMAL(10,2)  [永久删除]</span>
              {'\n'}
              <span style={{ color: '#4ade80' }}>+ SNAPSHOT backup_20261210_0935    [自动备份]</span>
            </pre>
            <div style={{ padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--line)', background: 'var(--surface)' }}>
              <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>IDEM: mig_0935</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn" style={{ padding: '5px 11px', fontSize: 12 }}>拒绝并附言</button>
                <button type="button" className="btn accent" style={{ padding: '5px 11px', fontSize: 12 }}>确认执行</button>
              </div>
            </div>
          </div>
        );
      case 'empty':
        return (
          <div style={{ width: '100%', maxWidth: 420, padding: 24, border: '1px dashed var(--line-strong)', borderRadius: 10, background: 'var(--bg)', textAlign: 'center' }}>
            <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>0 ROUTES · 5 MIN SETUP</div>
            <h4 style={{ margin: '8px 0 6px', fontSize: 16 }}>还没有配置模型路由</h4>
            <p style={{ margin: '0 auto 14px', fontSize: 13, color: 'var(--ink-secondary)', maxWidth: '36ch' }}>
              自动将简单请求分流至轻量模型，平均降低 52% 月度推理成本。
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              <button type="button" className="btn primary">新建路由</button>
              <button type="button" className="btn">载入推荐示例</button>
            </div>
          </div>
        );
    }
  }

  const current = CRITIQUES[curCase];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="card" style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div className="pill-group">
          {(Object.keys(CRITIQUES) as CaseKey[]).map((k) => (
            <button key={k} type="button" className={`pill ${curCase === k ? 'active' : ''}`} onClick={() => setCurCase(k)}>
              {CRITIQUES[k].label}
            </button>
          ))}
        </div>
        <div className="pill-group">
          {([
            ['split', '并排对照'],
            ['slop', '仅看默认'],
            ['craft', '仅看精修'],
          ] as [ViewMode, string][]).map(([m, label]) => (
            <button key={m} type="button" className={`pill ${view === m ? 'active' : ''}`} onClick={() => setView(m)}>
              {label}
            </button>
          ))}
          <button type="button" className={`pill ${xray ? 'active' : ''}`} onClick={() => setXray((v) => !v)}>
            {xray ? '关闭 X 光网格' : 'X 光网格'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: view === 'split' ? 'repeat(2, minmax(0, 1fr))' : '1fr', gap: 20 }}>
        {view !== 'craft' && (
          <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '11px 16px', borderBottom: '1px solid var(--line)', background: 'var(--surface-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 600 }}>
              <span>A · AI Default Output（无约束默认生成）</span>
              <span className="tag danger">SLOP PATTERN</span>
            </div>
            <div className={xray ? 'xray-active' : ''} style={{ padding: 24, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 330 }}>
              {renderSlop()}
            </div>
          </div>
        )}

        {view !== 'slop' && (
          <div style={{ border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', background: 'var(--surface)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '11px 16px', borderBottom: '1px solid var(--line)', background: 'var(--surface-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 600 }}>
              <span>B · Crafted Taste（注入 DESIGN.md 约束后）</span>
              <span className="tag ok">CRAFTED</span>
            </div>
            <div className={xray ? 'xray-active' : ''} style={{ padding: 24, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 330 }}>
              {renderCraft()}
            </div>
          </div>
        )}
      </div>

      <div className="card" style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, background: 'var(--surface-subtle)' }}>
        <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
          <strong style={{ color: 'var(--ink)' }}>可直接复制的 AI 修复指令：</strong>
          {current.promptFix}
        </div>
        <button
          type="button"
          className="btn primary"
          onClick={() => (window as unknown as { studioCopy?: (t: string, m: string) => void }).studioCopy?.(current.promptFix, '已复制本场景的反 Slop 修复指令')}
        >
          复制修复指令
        </button>
      </div>

      <div className="grid-3">
        {current.items.map((item) => (
          <div key={item.tag} className="card" style={{ padding: 18 }}>
            <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--accent-ink)', fontWeight: 600 }}>{item.tag}</div>
            <h4 style={{ margin: '6px 0 6px', fontSize: 15 }}>{item.title}</h4>
            <p style={{ margin: 0, fontSize: 13.5 }}>{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
