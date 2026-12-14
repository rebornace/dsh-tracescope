# TraceScope WorkBuddy Connector

独立连接器包（`source: tracescope`）。须**先于**专家团审核通过，专家团通过 `dependencies.connectors` 引用它。

## 结构

```text
tracescope-connector/
├── connector-meta.json
├── mcp.json              # stdio + runtime.node >=20
├── icon.svg
├── skills/tracescope-mcp/SKILL.md
└── README.md
```

## 打包

```bash
pnpm pack:workbuddy:connector
```

产物：`workbuddy/dist/tracescope-connector-0.1.1.zip`

重新提交前请先发布 `@rebornace/tracescope-mcp@0.3.8`（修正 `tracescope_open_panel` 描述，避免测试连接时自动开浏览器）。

## 注意

- 开放平台创建连接器通常需要**企业/组织主体**；个人主体可能被拦。
- MCP 为本地 stdio（`npx @rebornace/tracescope-mcp`）；审核环境需能拉 npm / 托管 Node。
