---
name: tracescope-impact
description: >
  Build a manual-test impact checklist from two git refs using TraceScope MCP
  (list commits, analyze impact, page diffs, create/publish hand-test job).
version: 0.1.0
author: rebornace
---

# TraceScope 功能影响分析

## 何时用

用户要知道改动影响哪些功能、需要手测/回归清单、或对比两个 Git 版本。

## 工具顺序

1. `tracescope_list_commits`（必要时）→ 确认稳定 / 待测  
2. 可选 `tracescope_analyze_impact`  
3. `tracescope_get_diff`（小批量 `offset`/`limit`）  
4. `tracescope_create_handtest_job` → 保存 `jobId`  
5. `tracescope_publish_handtest`：`items[{displayName,kind,risk,files,suggestedSteps,evidence}]`  
   - `kind`: `direct` | `ripple`  
   - `risk`: `high` | `medium` | `low`  

可视化：仅用户明确要求打开面板时才调用 `tracescope_open_panel`。

## 硬规则

- 证据必须来自工具返回的 diff / 分析，禁止编造模块名。  
- 未 publish 则侧栏/panel 清单不会刷新。  
- 私有仓鉴权用工具参数或 `~/.tracescope`，勿硬编码密钥。
