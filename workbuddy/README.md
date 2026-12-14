# WorkBuddy packaging

WorkBuddy-facing assets for TraceScope. **Does not replace** the DSH plugin (`@rebornace/dsh-tracescope`) or change `packages/*` runtime behavior.

| Path | What to upload |
|------|----------------|
| [`tracescope-connector/`](./tracescope-connector/) | **先审**：独立连接器 `source=tracescope` |
| [`tracescope-qa-expert-team/`](./tracescope-qa-expert-team/) | **后审**：专家团，依赖 `connectors: ["tracescope"]` |

## 审核顺序（重要）

1. `pnpm pack:workbuddy:connector` → 开放平台提交 **连接器**，等通过并发布。  
2. 确认客户端能连接 TraceScope，且对话里出现 `tracescope_*`。  
3. `pnpm pack:workbuddy` → 再提交 **专家团**（`0.1.1+`，依赖已上架连接器）。

不要只交专家团、靠包内 `.mcp.json` 顶审：审核环境常对内嵌 MCP 返回 `skipped`，会导致三柱全部无法交付而被驳回。

## Pack

```bash
pnpm pack:workbuddy:connector   # workbuddy/dist/tracescope-connector-*.zip
pnpm pack:workbuddy             # expert team stdio zip（专家团已改依赖连接器）
pnpm pack:workbuddy:http        # expert team HTTP 备用 zip
```

## Maintainers

- Keep agent routing aligned with `skills/tracescope-agent-playbook` and `docs/GUIDE.md`.
- Bump `@rebornace/tracescope-mcp` in connector `mcp.json` when releasing.
- Expert team avatars are placeholders; replace before store listing.
- Connector creation may require **enterprise/org** developer subject on WorkBuddy.
