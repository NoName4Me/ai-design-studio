import React, { useState } from 'react';

type StateKey =
  | 'ideal'
  | 'empty'
  | 'loading'
  | 'partial'
  | 'error'
  | 'offline'
  | 'extreme'
  | 'permission'
  | 'destructive';

interface StateSpec {
  key: StateKey;
  label: string;
  tag: string;
  tagTone: 'ok' | 'warn' | 'danger' | 'accent' | 'signal' | '';
  principle: string;
  slopMistake: string;
  checklist: string[];
}

const STATES: StateSpec[] = [
  {
    key: 'ideal',
    label: '01 · Ideal 理想态',
    tag: 'HAPPY PATH',
    tagTone: 'ok',
    principle: '主次层级清晰、数据等宽对齐、单行状态指示克制，焦点只落在核心任务。',
    slopMistake: '大多数人只设计这 1 种状态就宣称“画完了”，导致上线后 80% 真实场景崩坏。',
    checklist: ['唯一主按钮（Primary CTA）', '数值列启用 tabular-nums 右对齐', '信息密度与留白平衡'],
  },
  {
    key: 'empty',
    label: '02 · Empty 冷启动空态',
    tag: 'ACTIVATION',
    tagTone: 'accent',
    principle: '空状态是转化新用户的黄金 5 秒：说明价值 + 1 个主动作 + 1 个零门槛示例模板。',
    slopMistake: '只写一行灰色“暂无数据”，让新用户面对空白表格不知所措。',
    checklist: ['一句话讲清创建后能得到什么', '提供“载入示例”降低首步阻力', '禁止出现无意义的空表头'],
  },
  {
    key: 'loading',
    label: '03 · Loading 加载态',
    tag: 'PERCEIVED SPEED',
    tagTone: 'signal',
    principle: '用与最终布局同尺寸的骨架屏稳定视觉锚点（零 CLS 跳动），超过 2 秒补充阶段进度。',
    slopMistake: '整页白屏中间放一个转圈菊花，加载完瞬间页面剧烈抖动。',
    checklist: ['骨架屏高度与真实行高严格一致', '保留顶部导航与操作上下文', '长耗时任务给出阶段提示与取消按钮'],
  },
  {
    key: 'partial',
    label: '04 · Partial 部分降级态',
    tag: 'GRACEFUL DEGRADE',
    tagTone: 'warn',
    principle: '单个下游服务超时不应拖垮整页：正常区块先渲染，异常区块局部降级并支持单独重试。',
    slopMistake: '一个次要统计接口失败就弹出整页 Error Page，阻断核心主流程。',
    checklist: ['核心列表保持可读可操作', '失败指标显式标注“陈旧/不可用”而非显示 0', '提供局部刷新按钮'],
  },
  {
    key: 'error',
    label: '05 · Error 可恢复报错',
    tag: 'RECOVERY',
    tagTone: 'danger',
    principle: '人话解释原因 + 明确告知用户数据是否安全 + 给出至少一条可执行恢复路径。',
    slopMistake: '直接吐出原始栈信息或“500 Internal Server Error”，不告诉用户下一步怎么办。',
    checklist: ['告知本地草稿/数据未丢失', '提供“立即重试”与替代路径', '把 Request ID 折叠在次要元信息中便于排障'],
  },
  {
    key: 'offline',
    label: '06 · Offline 弱网与离线态',
    tag: 'RESILIENCE',
    tagTone: 'warn',
    principle: '明确切换为只读或本地队列模式，避免用户盲目点击提交后遭遇静默丢数据。',
    slopMistake: '断网后点击保存毫无反应，或者报错后直接清空表单。',
    checklist: ['顶部克制横幅提示离线状态', '已缓存数据仍可浏览', '写操作进入待同步队列或显式禁用并说明原因'],
  },
  {
    key: 'extreme',
    label: '07 · Extreme 极端数据态',
    tag: 'STRESS TEST',
    tagTone: 'signal',
    principle: '用超长无空格文件名、6 位数金额、万级列表检验折行、截断与分页，提前暴露布局炸裂。',
    slopMistake: '设计稿里名字全是 “Alex” 和 “$99”，上线遇到真实长文本直接把按钮顶出屏幕。',
    checklist: ['长标题采用 text-overflow: ellipsis + hover 全文', '大数字合理缩写或保持等宽不折行', '分页/虚拟滚动与总数清晰可见'],
  },
  {
    key: 'permission',
    label: '08 · Permission 无权限态',
    tag: 'GOVERNANCE',
    tagTone: '',
    principle: '让用户看懂“为什么点不了”以及“找谁/如何升级权限”，而不是神秘消失或点击报错。',
    slopMistake: '直接把按钮置灰且无任何 Tooltip，用户以为是页面卡死或 Bug。',
    checklist: ['清晰标识当前角色与所需角色', '提供“向管理员申请权限”直达入口', '敏感配置值做脱敏占位'],
  },
  {
    key: 'destructive',
    label: '09 · Destructive 不可逆高危态',
    tag: 'BLAST RADIUS',
    tagTone: 'danger',
    principle: '按爆炸半径匹配阻力：显式列出受影响资源数量、是否可恢复、以及二次确认输入。',
    slopMistake: '所有删除都用浏览器默认 confirm("确定删除吗？")，极易在审批疲劳下误删生产库。',
    checklist: ['显式列出影响范围（如 3 条线上路由）', '区分“软删除可撤销”与“永久销毁”', '高危操作要求输入资源名并视觉隔离危险按钮'],
  },
];

export default function StateMatrixSandbox() {
  const [active, setActive] = useState<StateKey>('ideal');
  const [confirmInput, setConfirmInput] = useState('');
  const spec = STATES.find((s) => s.key === active) || STATES[0];

  function renderStage() {
    switch (active) {
      case 'ideal':
        return (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottom: '1px solid var(--line)' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>模型路由规则 · prod-asia</div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>3 条活跃路由 · 近 15 分钟 P95 延迟 284 ms</div>
              </div>
              <button type="button" className="btn primary">新建路由</button>
            </div>
            <div className="font-mono-tech tabular" style={{ fontSize: 12.5 }}>
              {[
                { name: 'code-review-fast', target: 'Flash-2.5', p95: '182 ms', err: '0.02%' },
                { name: 'architecture-deep', target: 'Pro-Reasoning', p95: '410 ms', err: '0.05%' },
                { name: 'embed-docs-v3', target: 'Embed-Small', p95: '046 ms', err: '0.00%' },
              ].map((row) => (
                <div key={row.name} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.7fr 0.6fr', padding: '11px 0', borderBottom: '1px solid var(--line)', alignItems: 'center' }}>
                  <strong style={{ fontFamily: 'var(--sans)', fontSize: 13.5 }}>{row.name}</strong>
                  <span style={{ color: 'var(--ink-secondary)' }}>{row.target}</span>
                  <span style={{ textAlign: 'right' }}>{row.p95}</span>
                  <span style={{ textAlign: 'right', color: 'var(--ok)' }}>{row.err}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'empty':
        return (
          <div style={{ padding: '32px 20px', textAlign: 'center', border: '1px dashed var(--line-strong)', borderRadius: 8, background: 'var(--surface)' }}>
            <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.08em' }}>0 ACTIVE ROUTES</div>
            <h4 style={{ margin: '8px 0 6px', fontSize: 16 }}>还没有配置任何模型路由</h4>
            <p style={{ margin: '0 auto 18px', fontSize: 13.5, color: 'var(--ink-secondary)', maxWidth: '42ch' }}>
              通过路由规则将 70% 简单请求自动分流到低成本模型，平均可降低 52% 月度 API 账单。
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn primary" onClick={() => setActive('ideal')}>创建第一条路由</button>
              <button type="button" className="btn" onClick={() => setActive('ideal')}>载入 3 条推荐示例</button>
            </div>
          </div>
        );

      case 'loading':
        return (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 12, borderBottom: '1px solid var(--line)' }}>
              <div style={{ fontSize: 13, color: 'var(--muted)', fontFamily: 'var(--mono)' }}>SYNCING TELEMETRY · STEP 2/3</div>
              <span className="tag signal">LOADING</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              {[1, 2, 3].map((n) => (
                <div key={n} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.7fr 0.6fr', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                  <div style={{ height: 14, borderRadius: 4, background: 'var(--surface-subtle)' }} />
                  <div style={{ height: 14, borderRadius: 4, background: 'var(--surface-subtle)' }} />
                  <div style={{ height: 14, borderRadius: 4, background: 'var(--surface-subtle)' }} />
                  <div style={{ height: 14, borderRadius: 4, background: 'var(--surface-subtle)' }} />
                </div>
              ))}
            </div>
          </div>
        );

      case 'partial':
        return (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', marginBottom: 12, borderRadius: 6, background: 'var(--warn-soft)', border: '1px solid color-mix(in srgb, var(--warn) 35%, transparent)', fontSize: 12.5 }}>
              <span style={{ color: 'var(--warn)', fontWeight: 500 }}>计费指标服务响应超时，路由列表与配置修改不受影响。</span>
              <button type="button" className="btn" style={{ padding: '3px 9px', fontSize: 11.5 }} onClick={() => setActive('ideal')}>重试指标</button>
            </div>
            <div className="font-mono-tech tabular" style={{ fontSize: 12.5 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.8fr', padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                <strong style={{ fontFamily: 'var(--sans)' }}>code-review-fast</strong>
                <span style={{ color: 'var(--ok)' }}>ONLINE</span>
                <span style={{ textAlign: 'right', color: 'var(--muted)' }}>COST: N/A</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.8fr', padding: '10px 0' }}>
                <strong style={{ fontFamily: 'var(--sans)' }}>architecture-deep</strong>
                <span style={{ color: 'var(--ok)' }}>ONLINE</span>
                <span style={{ textAlign: 'right', color: 'var(--muted)' }}>COST: N/A</span>
              </div>
            </div>
          </div>
        );

      case 'error':
        return (
          <div style={{ padding: 18, border: '1px solid var(--line-strong)', borderRadius: 8, background: 'var(--surface)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ color: 'var(--danger)', fontSize: 14.5 }}>无法拉取集群路由配置</strong>
              <span className="tag ok">本地未提交修改已保留</span>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              控制平面网关返回 503（可能正在进行区域切换）。你可以立即重试，或导出当前配置到本地 JSON。
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn primary" onClick={() => setActive('ideal')}>立即重试</button>
                <button type="button" className="btn">导出本地草稿</button>
              </div>
              <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>REQ_ID: rt_9f2a8c</span>
            </div>
          </div>
        );

      case 'offline':
        return (
          <div>
            <div style={{ padding: '9px 12px', borderRadius: 6, background: 'var(--surface-subtle)', border: '1px solid var(--line-strong)', fontSize: 12.5, display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span><strong>离线只读模式</strong> · 显示 4 分钟前的本地缓存快照</span>
              <span className="tag warn">OFFLINE · 1 PENDING</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-secondary)', padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
              1 条修改（code-review-fast 权重调整）已存入本地队列，网络恢复后将自动同步。
            </div>
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn" disabled>新建路由（需联网）</button>
            </div>
          </div>
        );

      case 'extreme':
        return (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px solid var(--line)' }}>
              <span className="font-mono-tech tabular" style={{ fontSize: 12, color: 'var(--muted)' }}>SHOWING 1–2 OF 14,820 ROUTES</span>
              <span className="tag signal">OVERFLOW SAFE</span>
            </div>
            <div className="font-mono-tech tabular" style={{ fontSize: 12.5 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) 0.9fr 0.8fr', gap: 10, padding: '11px 0', borderBottom: '1px solid var(--line)', alignItems: 'center' }}>
                <span title="enterprise-multiregion-fallback-apac-tokyo-v4-production-critical-route" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'var(--sans)', fontWeight: 600 }}>
                  enterprise-multiregion-fallback-apac-tokyo-v4-production-critical-route
                </span>
                <span style={{ textAlign: 'right' }}>1,248,900 req</span>
                <span style={{ textAlign: 'right' }}>$128,450</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) 0.9fr 0.8fr', gap: 10, padding: '11px 0', alignItems: 'center' }}>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'var(--sans)', fontWeight: 600 }}>
                  legacy_zero_space_identifier_without_breaks_20261210_final
                </span>
                <span style={{ textAlign: 'right' }}>999,999+ req</span>
                <span style={{ textAlign: 'right' }}>$0.00</span>
              </div>
            </div>
          </div>
        );

      case 'permission':
        return (
          <div style={{ padding: 18, border: '1px solid var(--line)', borderRadius: 8, background: 'var(--surface)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ fontSize: 14.5 }}>生产环境路由处于只读保护</strong>
              <span className="tag">ROLE: VIEWER</span>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              修改 <code>prod-asia</code> 路由权重需要 <strong>Release Maintainer</strong> 权限。API 密钥已自动脱敏隐藏。
            </p>
            <div className="font-mono-tech" style={{ padding: '8px 10px', borderRadius: 6, background: 'var(--surface-subtle)', fontSize: 12, marginBottom: 14, color: 'var(--muted)' }}>
              UPSTREAM_KEY: sk-prod-••••••••••••••••9a2f
            </div>
            <button type="button" className="btn">向管理员申请临时编辑权限</button>
          </div>
        );

      case 'destructive':
        return (
          <div style={{ padding: 18, border: '1px solid var(--danger)', borderRadius: 8, background: 'var(--surface)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ color: 'var(--danger)', fontSize: 14.5 }}>永久删除路由集群 · prod-asia</strong>
              <span className="tag danger">IRREVERSIBLE</span>
            </div>
            <div style={{ padding: '10px 12px', borderRadius: 6, background: 'var(--danger-soft)', fontSize: 12.5, color: 'var(--danger)', marginBottom: 12 }}>
              爆炸半径：将立即中断 <strong>3 条线上生产路由</strong>（当前 QPS 420），且删除后不可通过撤销恢复。
            </div>
            <label style={{ display: 'block', fontSize: 12.5, marginBottom: 12, color: 'var(--ink-secondary)' }}>
              请输入 <code>prod-asia</code> 以解锁删除按钮：
              <input
                type="text"
                value={confirmInput}
                onChange={(e) => setConfirmInput(e.target.value)}
                placeholder="prod-asia"
                style={{
                  display: 'block',
                  width: '100%',
                  marginTop: 6,
                  padding: '7px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--line-strong)',
                  background: 'var(--bg)',
                  color: 'var(--ink)',
                  fontFamily: 'var(--mono)',
                  fontSize: 12.5,
                }}
              />
            </label>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button type="button" className="btn" onClick={() => { setConfirmInput(''); setActive('ideal'); }}>取消</button>
              <button
                type="button"
                className="btn accent"
                disabled={confirmInput !== 'prod-asia'}
                onClick={() => {
                  (window as unknown as { studioToast?: (m: string) => void }).studioToast?.('已通过二次核验（沙盒演示，未真实删除）');
                  setConfirmInput('');
                }}
              >
                确认永久删除
              </button>
            </div>
          </div>
        );
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: 6,
          padding: 6,
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--line)',
          background: 'var(--surface)',
        }}
      >
        {STATES.map((s) => {
          const isOn = active === s.key;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(s.key)}
              style={{
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                border: isOn ? '1px solid var(--ink)' : '1px solid transparent',
                background: isOn ? 'var(--ink)' : 'transparent',
                color: isOn ? 'var(--bg)' : 'var(--ink-secondary)',
                fontSize: 12,
                fontWeight: isOn ? 600 : 500,
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 140ms var(--ease)',
              }}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ background: 'var(--bg)', padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)' }}>LIVE COMPONENT STAGE</span>
            <span className={`tag ${spec.tagTone}`}>{spec.tag}</span>
          </div>
          {renderStage()}
        </div>

        <div className="card" style={{ padding: 22 }}>
          <div className="card-num">PRODUCT ENGINEERING RUBRIC</div>
          <h3 style={{ marginTop: 6 }}>{spec.label}</h3>
          <p style={{ marginTop: 6 }}><strong>核心原则：</strong>{spec.principle}</p>
          <p style={{ marginTop: 10 }}><strong>常见反面教材：</strong>{spec.slopMistake}</p>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
            <div className="font-mono-tech" style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 8 }}>ACCEPTANCE CHECKLIST</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              {spec.checklist.map((c) => (
                <li key={c} style={{ marginBottom: 5 }}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
