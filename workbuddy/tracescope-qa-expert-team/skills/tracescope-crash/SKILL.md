---
name: tracescope-crash
description: >
  Crash triage with TraceScope MCP from local USB capture, Umeng, or Crashlytics.
  Prefer analysisKind=reproduce (reproduction steps); use fix only when the user asks.
version: 0.1.0
author: rebornace
---

# TraceScope 崩溃分析

## 何时用

崩溃 / ANR / 堆栈、本机采集、友盟、Crashlytics；默认要「怎么复现」，不是一上来修代码。

## 工具顺序

1. 选定 provider：`local` | `umeng` | `crashlytics`  
2. 本机可选 capture 工具（Android adb；iOS 仅 macOS）  
3. `tracescope_crash_list` / `tracescope_crash_detail`  
4. `tracescope_crash_analyze`（文件提示可为空）  
5. `tracescope_create_crash_analysis_job`（默认 `analysisKind=reproduce`）  
6. `tracescope_publish_crash_analysis`

## 硬规则

- `reproduce`：只写前置 / 步骤 / 期望与实际。  
- `fix`：仅用户明确要求时；根因与最小修复须锚定堆栈。  
- 不编造符号；不推符号化 / 友盟 OpenAPI / 网页崩溃专项。  
- Windows 不做 iOS USB 实时采集。
