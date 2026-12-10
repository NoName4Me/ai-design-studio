# AI Design Studio OS

**Product Sense, Taste Calibration & Design Engineering OS.**

一套面向 AI 时代产品经理、全栈开发者与 Design Engineer 的静态开源工作台：把**从 0 到 1 的审美训练、9 大产品状态机、X 光交互标本库、24 标杆灵感收集库、8×5 实时风格复刻展台**与**四协议 AI 契约生成器**合为一体。

## 八大实操工坊

1. **品味健身房（`/gym`）**：10 关 5 秒眼力微差盲测 + 12 周可打卡训练营（本地 `localStorage` 持久化）。
2. **产品与状态机（`/product`）**：9 大产品状态机沙盒（Ideal / Empty / Loading / Partial / Error / Offline / Extreme / Permission / Destructive）+ LNO 杠杆取舍与 Pre-mortem 事前验尸工作台。
3. **A/B 审美对照（`/ab-lab`）**：4 大高频场景的 AI 默认产出 vs. 克制精修并排对比 + X 光网格 + 一键复制反 Slop 修复指令。
4. **四协议契约生成（`/studio`）**：实时调校视觉令牌，一键导出 `DESIGN.md`、W3C DTCG `tokens.json`、`SPEC.md` 与 `SKILL.md`。
5. **AI 原生交互范式（`/patterns`）**：Generative UI 空间原语、流式中途纠偏（Steering）与三层风险审批门禁。
6. **X 光解剖标本库（`/atlas`）**：8 份 MDX + Zod 强类型可交互产品难题解剖标本 + 四大行业视觉语法基因图谱。
7. **世界级灵感收集库（`/vault`）**：24 个顶级产品/交互/视觉/跨界标杆，每张卡片含实景微缩预览窗与「三行拆解（SEE / WHY / STEAL）」，支持本地收藏、录入与导出 Markdown。
8. **风格实景复刻展台（`/demo`）**：8 套世界级视觉风格（Linear、Stripe、Vercel Geist、Aesop、Teenage Engineering、出版书纸、Raycast、TradingView）× 5 种常见网页形态（落地页、控制台、定价页、文档页、设置页）一键实时切换与 X-Ray 透视。

## 技术栈

- **Astro 5**（纯静态输出 + Content Collections）
- **React 19 Islands**（局部水合交互沙盒）
- **Tailwind CSS v4 + 自定义瑞士-日系编辑部语义令牌**（明暗双主题）
- **MDX + Zod Schema**（强类型标本库）
- **零成本静态部署**：GitHub Actions → GitHub Pages（或 Cloudflare Workers Static Assets）

## 本地开发与构建

```bash
pnpm install
pnpm dev
```

运行静态完整性与反 Slop 检查：

```bash
python3 check.py
```

生产构建（含 GitHub Pages 子路径）：

```bash
pnpm astro build --site https://noname4me.github.io --base /ai-design-studio
```

## 零成本上线（GitHub Pages）

1. 将仓库推送至 GitHub（`main` 或 `master` 分支）。
2. 打开仓库 **Settings → Pages → Build and deployment**，将 Source 设为 **GitHub Actions**。
3. `.github/workflows/deploy.yml` 会自动执行 `pnpm install --frozen-lockfile` → `python3 check.py` → `pnpm astro build` 并部署到免费站点。
