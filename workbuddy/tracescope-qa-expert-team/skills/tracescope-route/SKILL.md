---
name: tracescope-route
description: >
  Route TraceScope QA team tasks: classify user intent into impact checklist,
  design-diff, or crash reproduction, then dispatch one specialist. Use when
  the lead must choose which TraceScope pillar to run.
version: 0.1.0
author: rebornace
---

# TraceScope 路由

主理人专用。先定柱，再分派，一次一事。

| 信号 | 成员 | Skill |
|------|------|--------|
| 影响 / 手测 / 回归 / 两版本 commit | `tracescope-impact-expert` | `tracescope-impact` |
| Figma / 蓝湖 / 设计差异 / 页面匹配 | `tracescope-design-expert` | `tracescope-design` |
| 崩溃 / ANR / 友盟 / Crashlytics / 复现 | `tracescope-crash-expert` | `tracescope-crash` |

## 规则

- TraceScope MCP（`tracescope_*`）不可用则先促连接，禁止空谈替代分析。
- 跨柱任务串行：前一柱 publish 完成后再开下一柱。
- 崩溃默认 `reproduce`；用户明确要修复再用 `fix`。
- 仅当用户明确要求打开可视化面板时才调用 `tracescope_open_panel`；连接/探活时禁止打开。
