# TraceScope 测试质量专家团

WorkBuddy **专家团**包装：用户只需召唤一次；主理人识别任务并分派

| 成员 | 职责 |
|------|------|
| 程调度（主理人） | 路由影响 / 设计 / 崩溃 |
| 验清单 | 功能影响分析 → 手测清单 |
| 对稿人 | Figma/蓝湖静态设计差异 |
| 复现侠 | 崩溃复现（默认）/ 定位修复（按需） |

底层能力来自开源包 [`@rebornace/tracescope-mcp`](https://www.npmjs.com/package/@rebornace/tracescope-mcp)（与 DSH 插件共用引擎）。本目录**不修改** `packages/dsh-tracescope`。

## 本机试装（开发）

1. Node.js ≥ 20。  
2. 在仓库根目录打包：

```bash
pnpm pack:workbuddy          # 默认 stdio：npx @rebornace/tracescope-mcp
pnpm pack:workbuddy:http     # HTTP：需本机先起 http://127.0.0.1:3847/mcp
```

3. 上传 `workbuddy/dist/` 下生成的 zip 到开放平台「专家团」，或按「我的专家」导入流程验证。  
4. 首次召唤时完成 TraceScope MCP 连接引导。

上架文案见 [`LISTING.md`](./LISTING.md)。HTTP 配置源文件为 [`.mcp.http.json`](./.mcp.http.json)（打 `http` 包时会写入 zip 内的 `.mcp.json`）。

HTTP 模式启动示例（仓库已 build 时）：

```bash
pnpm --filter @rebornace/tracescope-mcp start:http
# → http://127.0.0.1:3847/mcp
```

## 结构

```text
tracescope-qa-expert-team/
├── .codebuddy-plugin/plugin.json
├── settings.json    # Team 型必需：{"agent":"<lead agentName>"}
├── .mcp.json
├── agents/          # lead + 3 members
├── skills/          # route + 3 pillars
├── avatars/         # 512×512 placeholders — replace before store listing
├── README.md
└── LICENSE
```

## 版本

- 专家团包：`0.1.1`（依赖已上架连接器 `source=tracescope`，勿再仅靠内嵌 `.mcp.json` 过审）  
- 对齐 MCP：`@rebornace/tracescope-mcp@0.3.7`  
- 提交顺序：先 [`../tracescope-connector`](../tracescope-connector/) 过审发布，再传本专家团
