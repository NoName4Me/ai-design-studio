import React, { useEffect, useState } from 'react';

interface TaskItem {
  id: string;
  week: string;
  title: string;
  action: string;
  deliverable: string;
  minutes: string;
}

interface Phase {
  id: string;
  label: string;
  weeks: string;
  goal: string;
  tasks: TaskItem[];
}

const PHASES: Phase[] = [
  {
    id: 'p1',
    label: 'PHASE 01 · 眼力校准与词汇化',
    weeks: 'Week 1 – 2',
    goal: '把“感觉好看/不好看”翻译成精确的设计工程词汇（字距、留白、90/9/1、信息层级）。',
    tasks: [
      {
        id: 'w1-t1',
        week: 'W1',
        title: '完成站内 6 关眼力微差盲测并达到 100%',
        action: '反复刷完上方 6 道盲测，把每道题的光学与产品规律抄录到个人笔记。',
        deliverable: '6 条个人第一批视觉与交互铁律',
        minutes: '20 min',
      },
      {
        id: 'w1-t2',
        week: 'W1',
        title: '建立“按问题索引”的参考库（15 张切片）',
        action: '不要按公司建文件夹，按 5 个具体问题收集：空状态、高密度表格、错误恢复、导航层级、定价卡。每张强制写三行：看到了什么 / 为什么成立 / 偷哪条规则。',
        deliverable: '15 条三行拆解记录',
        minutes: '15 min × 5 天',
      },
      {
        id: 'w2-t1',
        week: 'W2',
        title: '每日 10 分钟 AI 产出毒舌诊断',
        action: '每天拿一个真实需求让 AI 裸奔生成界面，找出至少 3 处 Slop 症状并写出具体数值级修改意见（禁止说“更高级一点”）。',
        deliverable: '第一版个人 Negative Constraints 禁用清单',
        minutes: '10 min × 5 天',
      },
    ],
  },
  {
    id: 'p2',
    label: 'PHASE 02 · 手写 Copywork 与刻意破坏',
    weeks: 'Week 3 – 5',
    goal: '通过像素级手写临摹 + 故意破坏单一变量，打通“眼高手低”的最后一公里。',
    tasks: [
      {
        id: 'w3-t1',
        week: 'W3',
        title: '手写复刻 2 个标杆局部（Linear 列表 + Stripe 表单）',
        action: '禁用 AI 生成与插件导出，纯手写 HTML/CSS 1:1 复刻间距、边框灰阶与圆角，复刻前先猜 3 个它好看的原因，复刻后核对猜错了哪几个。',
        deliverable: '2 个像素级局部复刻 + 认知偏差复盘',
        minutes: '90 min × 2',
      },
      {
        id: 'w4-t1',
        week: 'W4',
        title: 'Mutation Drill：刻意破坏实验',
        action: '拿上周的复刻稿，依次破坏一个变量（字阶压平、1px 细线改阴影、取消 tabular-nums、增加第二强调色），截屏对比并写下为什么瞬间变廉价。',
        deliverable: '4 组“破坏前后”对照笔记',
        minutes: '45 min',
      },
      {
        id: 'w5-t1',
        week: 'W5',
        title: '手写 9 大边界状态全套切片',
        action: '选一个自己正在做的模块，参考本站「产品与状态机」把 Empty / Loading / Error / Extreme / Destructive 全部补齐。',
        deliverable: '1 套 9 状态完整组件切片',
        minutes: '120 min',
      },
    ],
  },
  {
    id: 'p3',
    label: 'PHASE 03 · 驯化 AI 与双契约闭环',
    weeks: 'Week 6 – 8',
    goal: '掌握 2026 黄金工作流：SPEC.md + DESIGN.md + 真机截图 + 独立评审 Subagent。',
    tasks: [
      {
        id: 'w6-t1',
        week: 'W6',
        title: '用双契约生成器产出一套专属行业规范',
        action: '在「双契约生成器」调校自己的色板与字阶，同时导出 W3C tokens.json、DESIGN.md、SPEC.md 与 SKILL.md。',
        deliverable: '放入真实项目根目录的 4 件套协议',
        minutes: '40 min',
      },
      {
        id: 'w7-t1',
        week: 'W7',
        title: '执行 3 轮真机截图 + 独立评审迭代',
        action: '用 Coding Agent 按契约生成页面后，开一个全新无历史上下文的窗口，贴入明暗双主题截图 + 自检清单，让它扮演毒舌设计总监挑刺并修复。',
        deliverable: 'V0 → V3 演进截图与修改 Diff 记录',
        minutes: '60 min',
      },
      {
        id: 'w8-t1',
        week: 'W8',
        title: '把 1 个纯聊天框需求重构为 AI-Native 混合界面',
        action: '挑一个需要对比或调参的 AI 功能，去掉冗长文本回复，改成滑块/矩阵/分级审批卡等直接操作原语。',
        deliverable: '1 个 Generative UI 可交互原型',
        minutes: '90 min',
      },
    ],
  },
  {
    id: 'p4',
    label: 'PHASE 04 · 跨界采风与 0-to-1 产品交付',
    weeks: 'Week 9 – 12',
    goal: '跳出软件同质化审美，独立交付一个兼具产品判断力与视觉辨识度的真实微产品。',
    tasks: [
      {
        id: 'w9-t1',
        week: 'W9',
        title: '软件之外采风：采集 10 个非软件视觉样本',
        action: '拍摄或收集建筑立面、瑞士海报、书籍扉页、精密仪表盘或器物包装，提炼出 1 套非互联网套路的色彩与网格比例。',
        deliverable: '1 套跨界原创 Color & Grid 配方',
        minutes: '60 min',
      },
      {
        id: 'w10-t1',
        week: 'W10–12',
        title: '从 0 到 1 交付 1 个真实上线微产品',
        action: '先用 LNO 与 Anti-Goals 砍掉 60% 非核心功能，再按 SPEC.md + DESIGN.md 构建并部署到免费静态站，完成明暗模式与 9 状态验收。',
        deliverable: '可公开访问的在线作品 + 复盘文章',
        minutes: '2 周冲刺',
      },
    ],
  },
];

const STORAGE_KEY = 'ai_design_studio_gym_progress_v2';

export default function TrainingTracker() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  const allTasks = PHASES.flatMap((p) => p.tasks);
  const completedCount = allTasks.filter((t) => done[t.id]).length;
  const pct = Math.round((completedCount / allTasks.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div className="kicker">PERSONAL PROGRESS (LOCAL STORAGE)</div>
          <h3 style={{ margin: '6px 0 4px', fontSize: 18 }}>
            12 周实操进度：{completedCount} / {allTasks.length} 项核心演练（{pct}%）
          </h3>
          <p style={{ margin: 0, fontSize: 13.5 }}>
            进度自动保存在你的浏览器本地。每完成一项，把交付物沉淀进自己的个人规范库。
          </p>
        </div>
        <div style={{ minWidth: 200 }}>
          <div style={{ height: 8, borderRadius: 999, background: 'var(--surface-subtle)', border: '1px solid var(--line)', overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)', transition: 'width 200ms var(--ease)' }} />
          </div>
          <div className="font-mono-tech tabular" style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 6, textAlign: 'right' }}>
            {pct}% COMPLETED
          </div>
        </div>
      </div>

      {PHASES.map((phase) => (
        <div key={phase.id} className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 10, paddingBottom: 14, borderBottom: '1px solid var(--line)' }}>
            <div>
              <div className="card-num">{phase.label}</div>
              <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--ink-secondary)' }}>{phase.goal}</p>
            </div>
            <span className="tag">{phase.weeks}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
            {phase.tasks.map((task) => {
              const checked = !!done[task.id];
              return (
                <label
                  key={task.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '22px minmax(0, 1fr)',
                    gap: 12,
                    padding: 14,
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${checked ? 'var(--ok)' : 'var(--line)'}`,
                    background: checked ? 'var(--ok-soft)' : 'var(--bg)',
                    cursor: 'pointer',
                    alignItems: 'start',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(task.id)}
                    style={{ marginTop: 3, accentColor: 'var(--ok)', width: 15, height: 15 }}
                  />
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                      <strong style={{ fontSize: 14.5, textDecoration: checked ? 'line-through' : 'none' }}>
                        [{task.week}] {task.title}
                      </strong>
                      <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>
                        {task.minutes}
                      </span>
                    </div>
                    <p style={{ margin: '6px 0 8px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>{task.action}</p>
                    <div className="font-mono-tech" style={{ fontSize: 11.5, color: 'var(--accent-ink)' }}>
                      DELIVERABLE: {task.deliverable}
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
