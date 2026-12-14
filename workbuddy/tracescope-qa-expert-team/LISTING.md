# WorkBuddy listing copy — TraceScope 测试质量专家团

上传专家团 zip 到 [WorkBuddy 开放平台](https://open.workbuddy.cn/) 时使用。  
**打 zip 时请排除本文件**（`pack-workbuddy-expert-team` 脚本已默认排除）。

## 中文

### 展示名称

TraceScope 测试质量团

### 职业头衔

测试质量专家团

### 一句话简介（约 40–50 字，已写入 plugin.json）

用户只需召唤本专家团；主理人自动识别任务并分派成员，基于 TraceScope 产出验证清单、设计差异报告或崩溃复现步骤。

### 标签（3）

影响分析 · 设计差异 · 崩溃复现

### 默认开场 / 快捷提示（与 plugin.json 一致）

1. 这次发版要测哪些功能？请给出可勾选的验证清单。  
2. 对比这个 Figma/蓝湖页面与代码实现，列出设计差异。  
3. 帮我输出这条崩溃的复现方式（优先复现，不要上来就深挖修复）。

### 详情说明（开放平台长描述可粘贴）

TraceScope 测试质量专家团面向测试与开发同学，**一次召唤即可**：

- **程调度（主理人）** 识别意图，自动分派成员  
- **验清单**：稳定版 ↔ 待测版 → 可勾选手测 / 回归清单  
- **对稿人**：Figma / 蓝湖与代码的**静态**设计差异（非真机截图 QA）  
- **复现侠**：本机崩溃采集 / 友盟 / Crashlytics → 默认「输出复现方式」  

底层为开源 MCP [`@rebornace/tracescope-mcp`](https://www.npmjs.com/package/@rebornace/tracescope-mcp)（Node ≥ 20）。可选打开本机三模式工作台（与 DeepSeek Harness 侧栏同款能力）。  
本专家团不替代 DSH 插件；DSH 用户可继续使用 `@rebornace/dsh-tracescope`。

仓库：https://github.com/rebornace/dsh-tracescope

### 定价建议

- 先上架 **免费** 专家团验证连接与路由  
- 后续若收费：优先「付费专家」买断或订阅（连接器暂不支持自助标价）

## English

### Display name

TraceScope QA Team

### Profession

QA Expert Team

### Short blurb

One summon: the lead routes to impact, design-diff, or crash specialists powered by TraceScope MCP for checklists, static UI diffs, and reproduction steps.

### Tags (3)

Impact Analysis · Design Diff · Crash Reproduce

### Default / quick prompts

1. What should we test for this release? Give me a checklist.  
2. Compare this Figma/Lanhu page with the code and list differences.  
3. Help me write reproduction steps for this crash (prefer reproduce over deep fix).

### Long description

TraceScope QA Team is for testers and developers who already work in WorkBuddy:

- **Lead** classifies the task and dispatches one specialist  
- **Impact** — stable vs under-test commits → actionable hand-test checklist  
- **Design** — static Figma / Lanhu vs code findings (not device screenshot QA)  
- **Crash** — local capture / Umeng / Crashlytics → reproduction steps by default  

Requires Node.js ≥ 20 and the bundled TraceScope MCP connect step. Optional local workbench via `tracescope_open_panel`.  
Open source engine: https://github.com/rebornace/dsh-tracescope

### Pricing note

Ship **free** first; paid expert listing later if needed (connector self-serve pricing is not available).

## Zip checklist

```
tracescope-qa-expert-team/
├── .codebuddy-plugin/plugin.json
├── settings.json             # Team 必需：{"agent":"tracescope-qa-lead"}
├── .mcp.json                 # stdio (default) or HTTP variant — see pack script --mcp=http
├── agents/
├── skills/
├── avatars/
├── README.md
└── LICENSE
```

Exclude: `LISTING.md`, `.mcp.http.json` (HTTP mode uses its contents *as* `.mcp.json` inside the zip only).
