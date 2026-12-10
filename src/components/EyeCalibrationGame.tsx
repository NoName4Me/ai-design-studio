import React, { useState } from 'react';

interface Drill {
  id: string;
  category: string;
  question: string;
  correctSide: 'A' | 'B';
  rule: string;
  explanation: string;
  renderA: () => React.ReactNode;
  renderB: () => React.ReactNode;
}

const DRILLS: Drill[] = [
  {
    id: 'tabular-nums',
    category: '01 · 数字排版纪律',
    question: '哪一组延迟与费用监控列表更易 0.5 秒扫读？',
    correctSide: 'B',
    rule: 'font-variant-numeric: tabular-nums + 右对齐数值列 + 统一小数位',
    explanation:
      '选项 A 的数字采用比例字宽且左对齐、小数位不统一（12.4ms vs 118.234ms），垂直扫读时小数点来回跳动；选项 B 开启 tabular-nums、右对齐并统一精度，形成精密仪器的阅读秩序。',
    renderA: () => (
      <div style={{ fontFamily: 'var(--sans)', fontSize: 13, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--line)', color: 'var(--muted)', fontSize: 11 }}>
          <span>Endpoint</span><span>Latency</span><span>Cost</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
          <span>/v1/chat</span><span>12.4 ms</span><span>$0.0041</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
          <span>/v1/embed</span><span>118.234 ms</span><span>$0.02</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
          <span>/v1/rerank</span><span>8.1 ms</span><span>$0.00125</span>
        </div>
      </div>
    ),
    renderB: () => (
      <div style={{ fontFamily: 'var(--mono)', fontSize: 12.5, width: '100%', fontVariantNumeric: 'tabular-nums' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', padding: '7px 0', borderBottom: '1px solid var(--line)', color: 'var(--muted)', fontSize: 11 }}>
          <span>ENDPOINT</span><span style={{ textAlign: 'right' }}>P95</span><span style={{ textAlign: 'right' }}>COST</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
          <span>/v1/chat</span><span style={{ textAlign: 'right' }}>012.4 ms</span><span style={{ textAlign: 'right' }}>$0.0041</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', padding: '8px 0', borderBottom: '1px solid var(--line)' }}>
          <span>/v1/embed</span><span style={{ textAlign: 'right' }}>118.2 ms</span><span style={{ textAlign: 'right' }}>$0.0200</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr', padding: '8px 0' }}>
          <span>/v1/rerank</span><span style={{ textAlign: 'right' }}>008.1 ms</span><span style={{ textAlign: 'right' }}>$0.0013</span>
        </div>
      </div>
    ),
  },
  {
    id: 'cta-hierarchy',
    category: '02 · 视觉重心与主次按钮',
    question: '哪一组操作栏的视觉主次更清晰、误操作率更低？',
    correctSide: 'A',
    rule: '同一视口区域只允许 1 个实心主操作按钮（Primary CTA）',
    explanation:
      '选项 B 同时放了 3 个高饱和实心按钮，视觉权重完全打架，用户需要停顿思考“到底该点哪个”；选项 A 遵循单一主操作原则，将次要与取消操作退回幽灵/描边态。',
    renderA: () => (
      <div style={{ width: '100%', padding: 16, border: '1px solid var(--line)', borderRadius: 8, background: 'var(--bg)' }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>发布新版本到生产环境</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 14 }}>将同步更新 4 个边缘节点的路由配置。</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <span className="btn" style={{ padding: '6px 11px', fontSize: 12 }}>取消</span>
          <span className="btn" style={{ padding: '6px 11px', fontSize: 12 }}>预览 Diff</span>
          <span className="btn primary" style={{ padding: '6px 11px', fontSize: 12 }}>确认发布</span>
        </div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', padding: 16, border: '1px solid var(--line)', borderRadius: 8, background: 'var(--bg)' }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>发布新版本到生产环境</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 14 }}>将同步更新 4 个边缘节点的路由配置。</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <span style={{ padding: '6px 11px', fontSize: 12, borderRadius: 6, background: '#dc2626', color: '#fff', fontWeight: 600 }}>取消</span>
          <span style={{ padding: '6px 11px', fontSize: 12, borderRadius: 6, background: '#2563eb', color: '#fff', fontWeight: 600 }}>预览 Diff</span>
          <span style={{ padding: '6px 11px', fontSize: 12, borderRadius: 6, background: '#16a34a', color: '#fff', fontWeight: 600 }}>确认发布</span>
        </div>
      </div>
    ),
  },
  {
    id: 'container-diet',
    category: '03 · 容器节食与留白呼吸',
    question: '哪一张成员信息卡更符合“少边界、高信噪比”原则？',
    correctSide: 'B',
    rule: '禁止卡片套卡片；用 1px 细线与间距落差替代多层嵌套边框',
    explanation:
      '选项 A 把每个字段都单独套进圆角小盒子，视觉边界过多导致视线被切碎；选项 B 去掉内层盒子，用对齐和轻重字色拉开层级，信息扫描速度明显更快。',
    renderA: () => (
      <div style={{ width: '100%', padding: 12, border: '1px solid var(--line-strong)', borderRadius: 12, background: 'var(--surface-subtle)' }}>
        <div style={{ padding: 10, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--surface)', marginBottom: 8 }}>
          <div style={{ fontWeight: 600, fontSize: 13.5 }}>Lin Chen</div>
          <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Staff Design Engineer</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div style={{ padding: 8, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--surface)', fontSize: 12 }}>角色：Admin</div>
          <div style={{ padding: 8, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--surface)', fontSize: 12 }}>时区：UTC+9</div>
        </div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', padding: 16, border: '1px solid var(--line)', borderRadius: 8, background: 'var(--bg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingBottom: 10, borderBottom: '1px solid var(--line)' }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Lin Chen</span>
          <span className="tag">ADMIN</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
          <span>Staff Design Engineer</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11.5, color: 'var(--muted)' }}>UTC+9</span>
        </div>
      </div>
    ),
  },
  {
    id: 'tracking-hierarchy',
    category: '04 · 标题字距与行高光学校准',
    question: '哪一段产品头图文字的排版更像顶级出版物？',
    correctSide: 'A',
    rule: '大标题收紧 letter-spacing (-0.025em) 与 line-height (1.15)，正文放宽行高 (1.65)',
    explanation:
      '选项 B 的大标题用了松散行高 1.65 且字距未收紧，标题和正文之间的亲密性（Proximity）断裂，显得松垮；选项 A 收紧标题字距行高，并在标题与正文间留出清晰节奏。',
    renderA: () => (
      <div style={{ width: '100%' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.15, letterSpacing: '-0.025em', fontWeight: 500, marginBottom: 10 }}>
          用明确的设计契约替代盲目提示词
        </div>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
          先锁死色彩比例与排版阶梯，再让模型生成组件代码，输出稳定性提升一个数量级。
        </p>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%' }}>
        <div style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.65, letterSpacing: '0.03em', fontWeight: 500, marginBottom: 4 }}>
          用明确的设计契约替代盲目提示词
        </div>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.3, color: 'var(--ink)' }}>
          先锁死色彩比例与排版阶梯，再让模型生成组件代码，输出稳定性提升一个数量级。
        </p>
      </div>
    ),
  },
  {
    id: 'error-recovery',
    category: '05 · 产品感：可恢复的错误态',
    question: '哪一个 API 失败提示真正具备“产品思维”？',
    correctSide: 'B',
    rule: '报错必须包含：发生了什么（人话）+ 影响范围（数据是否安全）+ 下一步恢复动作',
    explanation:
      '选项 A 只抛给用户一句冰冷的 502 状态码，用户不知道刚写的内容丢没丢、该刷新还是干等；选项 B 明确告知草稿已本地保存，并给出“立即重试”与“导出草稿”两条安全退路。',
    renderA: () => (
      <div style={{ width: '100%', padding: 14, border: '1px solid var(--danger)', borderRadius: 8, background: 'var(--danger-soft)', color: 'var(--danger)', fontSize: 13 }}>
        <strong>Error 502 Bad Gateway</strong>
        <div style={{ marginTop: 4, fontSize: 12 }}>Request failed with status code 502. Please try again later.</div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', padding: 14, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--bg)', fontSize: 13 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <strong style={{ color: 'var(--danger)' }}>同步暂时中断</strong>
          <span className="tag ok">本地草稿已安全保存</span>
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 10 }}>
          上游网关响应超时（502），你刚刚编辑的内容不会丢失。
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span className="btn primary" style={{ padding: '5px 10px', fontSize: 12 }}>立即重试</span>
          <span className="btn" style={{ padding: '5px 10px', fontSize: 12 }}>导出本地备份</span>
        </div>
      </div>
    ),
  },
  {
    id: 'empty-state',
    category: '06 · 产品感：冷启动空状态转化',
    question: '新用户首次进入工作台，哪一个空状态更容易完成首次激活？',
    correctSide: 'A',
    rule: '空状态不是死胡同：用一句话解释价值 + 提供 1 个主动作 + 1 个零门槛示例模板',
    explanation:
      '选项 B 只写“暂无数据”，把新用户晾在原地；选项 A 既给出创建主按钮，又提供“载入示例项目”，让用户在 5 秒内先看到成品效果再动手。',
    renderA: () => (
      <div style={{ width: '100%', padding: 18, border: '1px dashed var(--line-strong)', borderRadius: 8, textAlign: 'center', background: 'var(--bg)' }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>还没有设计契约</div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 12 }}>创建一份 DESIGN.md，或先加载瑞士出版风示例体验效果。</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          <span className="btn primary" style={{ padding: '5px 11px', fontSize: 12 }}>新建契约</span>
          <span className="btn" style={{ padding: '5px 11px', fontSize: 12 }}>载入示例</span>
        </div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', padding: 28, border: '1px solid var(--line)', borderRadius: 8, textAlign: 'center', background: 'var(--bg)' }}>
        <div style={{ fontSize: 13, color: 'var(--muted)' }}>暂无数据 (0 items)</div>
      </div>
    ),
  },
  {
    id: 'progressive-disclosure',
    category: '07 · 产品感：渐进式披露',
    question: '新建一个 Webhook 订阅，哪一版表单的新手完成率更高？',
    correctSide: 'A',
    rule: '默认只暴露 1–2 个必选项，将专家参数折叠并在标题栏用 1 行摘要展示当前默认值',
    explanation:
      '选项 B 一上来就平铺 5 个底层参数，直接劝退 80% 只需默认配置的用户；选项 A 保留核心路径，把重试与超时收进可展开抽屉并透明标出默认值。',
    renderA: () => (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="font-mono-tech" style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line-strong)', background: 'var(--bg)', fontSize: 12 }}>/api/v1/webhooks/billing</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 10px', borderRadius: 6, border: '1px solid var(--line)', background: 'var(--surface-subtle)', fontSize: 11.5, color: 'var(--ink-secondary)' }}>
          <span>高级参数（已折叠）</span><span className="font-mono-tech">Timeout 30s · Retry 3x</span>
        </div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 11, color: 'var(--muted)' }}>
        <div style={{ padding: 6, border: '1px solid var(--line)', borderRadius: 4 }}>Endpoint Path*</div>
        <div style={{ padding: 6, border: '1px solid var(--line)', borderRadius: 4 }}>Timeout (ms)*</div>
        <div style={{ padding: 6, border: '1px solid var(--line)', borderRadius: 4 }}>Max Retries*</div>
        <div style={{ padding: 6, border: '1px solid var(--line)', borderRadius: 4 }}>Backoff Factor*</div>
        <div style={{ padding: 6, border: '1px solid var(--line)', borderRadius: 4, gridColumn: 'span 2' }}>HMAC-SHA256 Custom Header</div>
      </div>
    ),
  },
  {
    id: 'dark-mode-contrast',
    category: '08 · 暗色模式边界与护眼对比',
    question: '在暗色模式下，哪一张数据卡片的层级更清晰、久看不刺眼？',
    correctSide: 'B',
    rule: '暗色模式忌用纯黑 #000 配纯白 #fff + 消失边框；用深墨分层与 1px 细灰边界定表面',
    explanation:
      '选项 A 用了刺眼的纯黑纯白配高饱和亮蓝，夜间久看极易产生光晕疲劳；选项 B 用深墨阶梯（#111110 → #1b1b18）、柔和暖白字与清晰 1px 灰线构建高级暗色质感。',
    renderA: () => (
      <div style={{ width: '100%', padding: 14, borderRadius: 8, background: '#000000', color: '#ffffff' }}>
        <div style={{ fontWeight: 700, fontSize: 13.5, color: '#00aaff' }}>SYSTEM STATUS</div>
        <div style={{ fontSize: 12, marginTop: 4 }}>All 12 edge nodes operational. Latency 42ms.</div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', padding: 14, borderRadius: 8, background: '#181816', border: '1px solid #30302b', color: '#edece4' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--mono)', fontSize: 11, color: '#9c998e' }}>
          <span>SYSTEM STATUS</span><span style={{ color: '#59b884' }}>NOMINAL</span>
        </div>
        <div style={{ fontSize: 12.5, marginTop: 6, color: '#d4d2c7' }}>All 12 edge nodes operational · P95 42 ms</div>
      </div>
    ),
  },
  {
    id: 'ai-citation-trust',
    category: '09 · AI 原生交互：信任与溯源',
    question: '哪一条 AI 总结结论更值得业务负责人直接拿去决策？',
    correctSide: 'A',
    rule: 'AI 关键数字必须附带内联可点击来源与数据时间窗，绝不让用户盲信黑盒文本',
    explanation:
      '选项 B 只给出一句无出处的自信断言，一旦模型幻觉就会酿成决策事故；选项 A 标出数据时间窗与可溯源来源角标，1 秒完成事实验证。',
    renderA: () => (
      <div style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid var(--line)', background: 'var(--bg)', fontSize: 12.5 }}>
        <div>Q3 推理成本环比下降 <strong>38.4%</strong> <span className="tag signal" style={{ fontSize: 9.5 }}>Billing-Q3.csv</span>，主因为前缀缓存命中率升至 91%。</div>
        <div className="font-mono-tech" style={{ fontSize: 10.5, color: 'var(--muted)', marginTop: 6 }}>WINDOW: 2026-07-01 – 09-30 · VERIFIED</div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', padding: 12, borderRadius: 8, border: '1px solid var(--line)', background: 'var(--bg)', fontSize: 12.5 }}>
        根据我的综合分析，你们最近一个季度的成本大幅下降了近四成，整体表现非常出色，建议继续保持当前架构！
      </div>
    ),
  },
  {
    id: 'pricing-decision',
    category: '10 · 定价页决策效率',
    question: '哪一组 2 档方案对比更容易让用户在 5 秒内看懂该选哪档？',
    correctSide: 'B',
    rule: '定价对比只列决定性配额差异，且仅对 1 档推荐方案使用实心主按钮',
    explanation:
      '选项 A 两档都用同样重的实心按钮且卖点全是“安全可靠”这类空话；选项 B 用量化配额拉开差距，并用描边/实心按钮明确视觉锚点。',
    renderA: () => (
      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
        <div style={{ padding: 10, border: '1px solid var(--line)', borderRadius: 6 }}>
          <strong>Basic $19</strong><div style={{ color: 'var(--muted)', margin: '4px 0 8px' }}>安全稳定 · 云端同步</div>
          <span className="btn primary" style={{ width: '100%', justifyContent: 'center', padding: '4px 8px', fontSize: 11 }}>立即购买</span>
        </div>
        <div style={{ padding: 10, border: '1px solid var(--line)', borderRadius: 6 }}>
          <strong>Pro $49</strong><div style={{ color: 'var(--muted)', margin: '4px 0 8px' }}>极速体验 · 尊享服务</div>
          <span className="btn primary" style={{ width: '100%', justifyContent: 'center', padding: '4px 8px', fontSize: 11 }}>立即购买</span>
        </div>
      </div>
    ),
    renderB: () => (
      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
        <div style={{ padding: 10, border: '1px solid var(--line)', borderRadius: 6 }}>
          <strong>Starter $0</strong><div className="font-mono-tech" style={{ color: 'var(--muted)', margin: '4px 0 8px', fontSize: 11 }}>20 req/min · 个人</div>
          <span className="btn" style={{ width: '100%', justifyContent: 'center', padding: '4px 8px', fontSize: 11 }}>免费开始</span>
        </div>
        <div style={{ padding: 10, border: '1.5px solid var(--ink)', borderRadius: 6 }}>
          <strong>Studio $49</strong><div className="font-mono-tech" style={{ color: 'var(--muted)', margin: '4px 0 8px', fontSize: 11 }}>120 req/min · 团队 SSO</div>
          <span className="btn primary" style={{ width: '100%', justifyContent: 'center', padding: '4px 8px', fontSize: 11 }}>升级 Studio</span>
        </div>
      </div>
    ),
  },
];

export default function EyeCalibrationGame() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const drill = DRILLS[index];
  const isCorrect = picked === drill.correctSide;

  function handlePick(side: 'A' | 'B') {
    if (picked) return;
    setPicked(side);
    if (side === drill.correctSide) {
      setScore((s) => s + 1);
    }
  }

  function handleNext() {
    if (index + 1 >= DRILLS.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }

  function handleRestart() {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / DRILLS.length) * 100);
    return (
      <div className="card" style={{ padding: 28 }}>
        <div className="kicker">CALIBRATION COMPLETE</div>
        <h3 style={{ fontSize: 22, marginTop: 10 }}>
          本轮眼力校准得分：{score} / {DRILLS.length}（{pct}%）
        </h3>
        <p style={{ marginTop: 8, maxWidth: '58ch' }}>
          {pct >= 85
            ? '你的视觉与产品微差感知已进入高敏感区间。下一步建议直接进入下方的「阶段二：手写 Copywork + 刻意破坏实验」，把眼力转化为代码手感。'
            : '你已经识别出最容易拉低界面质感的盲区。建议重刷一遍错题，并把每道题对应的单行规则写进你的个人 DESIGN.md。'}
        </p>
        <div style={{ marginTop: 18 }}>
          <button type="button" className="btn primary" onClick={handleRestart}>
            重新开始 6 关盲测
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ borderTop: '1px solid var(--line)', paddingTop: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
        <div>
          <span className="tag accent">{drill.category}</span>
          <h3 style={{ margin: '8px 0 0', fontSize: 17.5, fontWeight: 600 }}>{drill.question}</h3>
        </div>
        <div className="font-mono-tech tabular" style={{ fontSize: 12, color: 'var(--muted)', padding: '5px 10px', borderRadius: 6, border: '1px solid var(--line)', background: 'var(--surface-elevated)' }}>
          ROUND {index + 1} / {DRILLS.length} · SCORE {score}
        </div>
      </div>

      <div className="grid-2" style={{ gap: 20 }}>
        {(['A', 'B'] as const).map((side) => {
          const isRight = side === drill.correctSide;
          let borderColor = 'var(--line-strong)';
          if (picked) {
            if (isRight) borderColor = 'var(--ok)';
            else if (picked === side) borderColor = 'var(--danger)';
          }
          return (
            <button
              key={side}
              type="button"
              onClick={() => handlePick(side)}
              style={{
                textAlign: 'left',
                padding: 22,
                borderRadius: 'var(--radius-md)',
                border: `1.5px solid ${borderColor}`,
                background: 'var(--surface-elevated)',
                boxShadow: 'var(--shadow-sm)',
                cursor: picked ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                transition: 'border-color 140ms var(--ease), transform 140ms var(--ease)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', paddingBottom: 10, borderBottom: '1px solid var(--line)' }}>
                <span className="font-mono-tech" style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)' }}>
                  OPTION {side} · 点击盲选
                </span>
                {picked && isRight && <span className="tag ok">BETTER CRAFT</span>}
                {picked && !isRight && picked === side && <span className="tag danger">SLOP / FRICTION</span>}
              </div>
              <div style={{ width: '100%', pointerEvents: 'none' }}>
                {side === 'A' ? drill.renderA() : drill.renderB()}
              </div>
            </button>
          );
        })}
      </div>

      {picked && (
        <div
          style={{
            marginTop: 18,
            padding: 16,
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--line)',
            background: 'var(--surface-subtle)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <strong style={{ fontSize: 14, color: isCorrect ? 'var(--ok)' : 'var(--accent-ink)' }}>
              {isCorrect ? '判断准确' : `更优解是 Option ${drill.correctSide}`}
            </strong>
            <span className="font-mono-tech" style={{ fontSize: 11.5, color: 'var(--muted)' }}>
              RULE: {drill.rule}
            </span>
          </div>
          <p style={{ margin: '8px 0 14px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
            {drill.explanation}
          </p>
          <button type="button" className="btn primary" onClick={handleNext}>
            {index + 1 >= DRILLS.length ? '查看校准总结' : '下一关 →'}
          </button>
        </div>
      )}
    </div>
  );
}
