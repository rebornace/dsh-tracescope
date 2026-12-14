---
name: tracescope-design
description: >
  Static Figma/Lanhu vs code UI review with TraceScope MCP: start visual review,
  design snapshot, publish findings, or rematch page to file.
version: 0.1.0
author: rebornace
---

# TraceScope 设计差异分析

## 何时用

用户要对比设计稿与实现、做 UI 走查、或纠正页面↔代码文件映射。

## UI 走查

1. `tracescope_start_visual_review`（`repoPath`、`adapterId`、`relativePath`、设计 URL）  
2. `tracescope_get_design_snapshot`（优先指定 `nodeId`，限制 `maxNodes`）  
3. 阅读真实源码；只报有依据的差异  
4. `tracescope_publish_visual_findings`（`nodeId` 须来自快照）

## 页面重匹配

1. `tracescope_start_page_rematch`  
2. `tracescope_publish_page_rematch`（`picks` 含 `adapterId`/`relativePath`/`reason`）

## 硬规则

- 静态对比，不是真机/浏览器截图 QA。  
- 禁止自行调用 Figma REST 或粘贴整棵设计树。  
- 禁止在参数/回复中嵌入 data URL 大图。
