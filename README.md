# AI Design Studio OS

**Product Sense, Taste Calibration & Design Engineering OS.**

一套面向 AI 时代产品经理、全栈开发者与 Design Engineer 的纯静态开源工作台：把**从 0 到 1 的审美训练、9 大产品状态机、X 光交互标本库、24 标杆 × 12 套实景风格灵感图鉴**与**四协议 AI 契约生成器**合为一体，零成本部署在 GitHub Pages。

## 界面实景预览

![AI Design Studio OS 首页总览与 AI Slop vs Crafted 对比拉杆](docs/screenshots/home.png)

![世界级实景灵感图鉴：宫格同屏对比与 12 套专属视觉基因](docs/screenshots/vault.png)

## 七大实操工作区（Seven Studio Wings）

1. **品味健身房（`/gym`）**：10 关 5 秒眼力微差盲测 + 12 周可打卡训练营（本地 `localStorage` 持久化）。
2. **产品与状态机（`/product`）**：9 大产品状态机沙盒（Ideal / Empty / Loading / Partial / Error / Offline / Extreme / Permission / Destructive）+ LNO 杠杆取舍与 Pre-mortem 事前验尸工作台。
3. **A/B 审美对照（`/ab-lab`）**：4 大高频场景的 AI 默认产出 vs. 克制精修并排对比 + X 光网格 + 一键复制反 Slop 修复指令。
4. **四协议契约生成（`/studio`）**：实时调校视觉令牌，一键导出 `DESIGN.md`、W3C DTCG `tokens.json`、`SPEC.md` 与 `SKILL.md`。
5. **AI 原生交互范式（`/patterns`）**：Generative UI 空间原语、流式中途纠偏（Steering）与三层风险审批门禁。
6. **X 光解剖标本库（`/atlas`）**：8 份 MDX + Zod 强类型可交互产品难题解剖标本 + 四大行业视觉语法基因图谱。
7. **世界级实景灵感图鉴（`/vault`）**：统一宫格画廊与全尺寸检视弹窗——收录 24 个顶级产品、交互、视觉与跨界标杆，内置 **12 套专属风格实景引擎**（Linear、Stripe、Raycast、Perplexity、Cursor、Notion、Figma、Vercel Geist、Aesop、Teenage Engineering、出版书纸、TradingView）× **5 种常见网页形态**（落地页、控制台、定价页、文档页、设置页）宫格同屏横向对比；点击卡片按需加载全尺寸可交互实景、`X-Ray` 风格基因、`SEE / WHY / STEAL` 三行拆解与 `DESIGN.md` 契约导出，支持本地收藏、录入与 Markdown 导出。

## 技术栈与性能设计

- **Astro 5**（纯静态输出 + Content Collections）
- **React 19 Islands + `React.lazy` 按需拆分**：灵感图鉴初始渲染仅加载轻量化宫格缩略画布，全尺寸交互复刻引擎（`FullStyleReplica`）在点击卡片时才按需加载，显著压缩首屏 JS 体积
- **Tailwind CSS v4 + 自定义瑞士-日系编辑部语义令牌**（明暗双主题 + 窄屏响应式适配）
- **MDX + Zod Schema**（强类型标本库校验）
- **零成本静态 CI/CD**：GitHub Actions（`pnpm` v10 + `astro check` + `check.py` + `astro build`）自动部署至 GitHub Pages

## 本地开发与验证

```bash
pnpm install
pnpm dev
```

运行全量类型检查、反 Slop / 零 Emoji 规范检查与生产构建：

```bash
pnpm astro check
python3 check.py
pnpm astro build --site https://noname4me.github.io --base /ai-design-studio
```

## 零成本上线（GitHub Pages）

1. 将仓库推送至 GitHub（`main` 或 `master` 分支）。
2. 打开仓库 **Settings -> Pages -> Build and deployment**，将 Source 设为 **GitHub Actions**。
3. `.github/workflows/deploy.yml` 会自动执行 `pnpm install --frozen-lockfile` -> `pnpm astro check` -> `python3 check.py` -> `pnpm astro build` 并部署到免费站点。
