---
name: tracescope-mcp
description: >
  How to use TraceScope MCP tools for impact checklists, static design diff,
  and crash reproduction. Prefer publish_* after job-based flows. Never open
  the visual panel unless the user explicitly asks.
version: 0.1.1
author: rebornace
---

# TraceScope MCP

连接成功后应出现 `tracescope_*` 工具。不要用纯聊天猜 Git diff / 设计树 / 堆栈符号。

## 三柱入口（默认走工具链，不要打开浏览器）

| 意图 | 关键工具 |
|------|----------|
| 影响 / 手测清单 | `tracescope_list_commits` → `tracescope_analyze_impact` / `tracescope_get_diff` → `tracescope_create_handtest_job` → `tracescope_publish_handtest` |
| 设计差异 | `tracescope_start_visual_review` → `tracescope_get_design_snapshot` → `tracescope_publish_visual_findings`（或 rematch 流程） |
| 崩溃复现 | `tracescope_crash_list` / `detail` → `tracescope_crash_analyze` → `tracescope_create_crash_analysis_job`（默认 `reproduce`）→ `tracescope_publish_crash_analysis` |

## `tracescope_open_panel`（严格限制）

- **仅当用户明确要求**打开可视化面板 / 工作台 / UI 时才调用。
- **禁止**在连接器「测试连接」、首次连接、探活、或普通三柱分析流程中调用。
- 不要因为「更直观」「适合测试同学」等理由主动打开 `http://127.0.0.1:3927/`。

## 硬规则

- Job 流程必须 `publish_*`，否则 panel 不刷新。
- 凭证（Figma / 蓝湖 / 友盟 / Crashlytics）仅来自用户或 `~/.tracescope`。
- 设计对比是静态的；崩溃默认输出复现方式。
- 若工具未注册：只输出「阻塞报告」（缺哪些工具、请用户连接 TraceScope），禁止编造分析结果。
