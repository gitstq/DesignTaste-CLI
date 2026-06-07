# 🎨 DesignTaste-CLI

<div align="center">

**輕量級AI Agent介面設計品味增強工具集 — 專為中國AI生態優化**

[![GitHub stars](https://img.shields.io/github/stars/gitstq/DesignTaste-CLI?style=social)](https://github.com/gitstq/DesignTaste-CLI)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](package.json)

[🇨🇳 简体中文](README.md) | [🇭🇰 繁體中文](README.zh-TW.md) | [🇺🇸 English](README.en.md)

---

> 🚫 **讓AI告別「紫藍漸變 + Inter字體 + 圖標卡片網格」的千篇一律**
>
> DesignTaste-CLI 是一套專為中國AI生態設計的**介面設計品味增強技能包**，透過即插即用的 SKILL.md 文件，讓 Claude Code、Cursor、Codex、Trae 等主流 AI 編碼工具生成**有品味、有呼吸感、非模板化**的中文介面。

</div>

---

## ✨ 核心特性

### 🎨 六大核心設計技能

| 技能名稱 | 安裝名 | 描述 |
|---|---|---|
| **🎯 design-taste** | `design-taste-frontend-cn` | 核心設計品味技能 — 字體/色彩/間距/動效全維度規範 |
| **🏮 chinese-ui** | `chinese-ui-patterns` | 中文介面模式庫 — 中國特色UI元件與設計規範 |
| **🛡️ anti-slop** | `anti-slop-patterns` | **27條確定性抗AI味規則** — 自動檢測與修復 |
| **🧬 glm-optimized** | `glm-optimized-design` | **GLM-5.1 專屬優化** — 針對智譜AI模型深度調優 |
| **🌿 minimalist-cn** | `minimalist-cn-ui` | 極簡中文UI — Notion/Linear 風格 |
| **🏢 enterprise-cn** | `enterprise-cn-ui` | 企業級B端設計 — 後臺管理系統專業規範 |

### 🚀 差異化亮點

- ✅ **中國AI生態原生支援** — 深度優化 GLM-5.1、DeepSeek、Qwen 等國產大模型
- ✅ **中文設計模式庫** — 手機號登入、ICP備案、中文字體排印等中國特色規範
- ✅ **27條反模式規則** — 確定性檢測AI味設計：紫藍漸變、彈跳動畫、圖標卡片柵格
- ✅ **6種設計風格** — 從極簡到企業級，覆蓋全場景
- ✅ **多AI工具相容** — Cursor / Claude Code / Codex / Trae / Gemini CLI / GitHub Copilot
- ✅ **CLI一鍵安裝** — `npx designtaste install` 即刻生效
- ✅ **零外部依賴** — 純SKILL.md文件 + 輕量CLI，無第三方API呼叫

---

## 🚀 快速開始

### 環境要求

- **Node.js** >= 18.0.0
- 任意支援 Agent Skills 的 AI 編碼工具（Cursor / Claude Code / Codex / Trae 等）

### 一鍵安裝

```bash
# 推薦：使用 npx 安裝（自動檢測你的AI工具）
npx designtaste install

# 指定AI工具安裝
npx designtaste install --tool cursor
npx designtaste install --tool claude
npx designtaste install --tool codex
npx designtaste install --tool trae

# 安裝到指定專案目錄
npx designtaste install --project /path/to/your-project

# 僅安裝特定技能
npx designtaste install --skills "design-taste,chinese-ui"
```

**安裝後，重啟你的 AI 編碼工具即可生效。**

### 手動安裝

另一種方式，直接將 skills 目錄複製到對應位置：

```bash
# Cursor
cp -r skills/* ~/.cursor/skills/

# Claude Code（專案級）
cp -r skills/* .claude/skills/

# Codex CLI
cp -r skills/* .agents/skills/
```

---

## 📖 詳細使用指南

### 技能命令

安裝後，在AI編碼工具中輸入以下命令：

```
/designtaste               檢視所有可用命令
/designtaste craft         從零構建 — 設計 → 編碼全流程
/designtaste polish        最終打磨 — 設計系統對齊
/designtaste audit         技術審計 — 可訪問性/效能/響應式
/designtaste critique      UX評審 — 資訊層級/清晰度
/designtaste distill       精簡至本質
/designtaste chinese       應用中文UI設計模式
/designtaste animate       新增有目的動效
/designtaste colorize      引入戰略性色彩
/designtaste bolder        增強平淡設計
/designtaste quieter        調低過分設計

# GLM-5.1 專屬命令
/glm craft                 利用GLM-5.1長上下文生成完整頁面
/glm refine                品味審查與優化
/glm component             生成高品質元件
```

### CLI 工具命令

```bash
# 檢視版本資訊
npx designtaste info

# 列出所有可用技能
npx designtaste list

# 檢測程式碼中的AI味反模式
npx designtaste detect ./src
npx designtaste detect ./src --format json
npx designtaste detect ./src --verbose

# 檢視幫助
npx designtaste --help
```

### 在提示詞中引用

在 AI 對話中附加以下上下文：

```
請參考 DesignTaste 設計規範生成介面：
- 語言：中文
- 字體：HarmonyOS Sans / PingFang SC
- 色彩：OKLCH 色彩空間，暖灰中性色
- 間距：4px 基準系統
- 禁止：紫藍漸變、Inter字體、圖標卡片網格、彈跳動畫
- 要求：行動優先響應式，WCAG AA 對比度
```

---

## 🎯 設計與AI味的對比

| 維度 | ❌ AI味設計 | ✅ DesignTaste 增強 |
|---|---|---|
| 配色 | 紫藍漸變 `#667eea → #764ba2` | OKLCH 暖灰 + 品牌主色 |
| 字體 | Inter / Arial | HarmonyOS Sans / PingFang SC |
| 佈局 | 圓角圖示+標題+描述的3列網格 | 清晰資訊層級 + 有節奏的留白 |
| 內容 | Lorem Ipsum | 真實中文內容 |
| 間距 | 擁擠/無系統 | 4px 基準網格系統 |
| 動效 | 彈跳緩動 | 自然緩動 (0.16, 1, 0.3, 1) |
| 響應式 | 無 | 行動優先 Container Queries |
| 可訪問性 | 忽略 | WCAG AA 標準 |

### 範例頁面

專案附帶了 [設計對比範例頁面](examples/comparison.html)，可直接在瀏覽器開啟檢視好壞設計的直觀對比。

---

## 💡 設計思路與迭代規劃

### 設計理念

DesignTaste-CLI 的核心概念是：**好的設計不是裝飾，而是功能**。每個設計決策都應該有目的，每個像素都應該有存在的理由。

我們從三個維度解決AI生成介面的品味問題：

1. **預防** — 透過 SKILL.md 在AI生成前植入設計規範
2. **檢測** — 透過反模式規則在生成後自動識別問題
3. **修復** — 透過具體命令指導AI進行定向優化

### 技術選型

| 決策 | 選擇 | 原因 |
|---|---|---|
| 技能格式 | SKILL.md | 即插即用，所有主流AI工具支援 |
| CLI語言 | Node.js | 零依賴安裝，`npx` 開箱即用 |
| 色彩空間 | OKLCH | 人眼感知均勻，易於程式化調整 |
| 字型策略 | 系統字型堆疊 | 無需載入外部資源，效能最優 |

### 迭代規劃

| 版本 | 計劃內容 | 狀態 |
|---|---|---|
| v1.0.0 | 6大核心技能 + CLI + 三語README | ✅ 已完成 |
| v1.1.0 | 網頁端線上檢測工具 | 📝 規劃中 |
| v1.2.0 | VS Code 外掛支援 | 📝 規劃中 |
| v1.3.0 | Figma 設計令牌匯出 | 📝 規劃中 |
| v2.0.0 | 社群貢獻技能市場 | 🚀 遠期計劃 |

---

## 📦 打包與部署指南

### CLI 全域安裝

```bash
# 從原始碼安裝
git clone https://github.com/gitstq/DesignTaste-CLI.git
cd DesignTaste-CLI
npm install
npm link

# 或直接從 npm
npm install -g designtaste-cli
```

### 作為專案依賴

```bash
npm install designtaste-cli --save-dev
```

### 相容環境

- **作業系統**: Windows / macOS / Linux
- **Node.js**: >= 18.0.0
- **AI工具**: Cursor ≥ 0.45 / Claude Code / Codex CLI / Trae / Gemini CLI / OpenCode / GitHub Copilot

---

## 🤝 貢獻指南

我們歡迎所有形式的貢獻！無論是提交 Issue、PR，還是提出新技能建議。

### 貢獻步驟

1. Fork 本倉庫
2. 建立特性分支: `git checkout -b feat/amazing-feature`
3. 提交更改: `git commit -m 'feat: 添加某個特性'`
4. 推送到分支: `git push origin feat/amazing-feature`
5. 提交 Pull Request

### 提交規範

請遵循 [Angular Commit Convention](https://www.conventionalcommits.org/)：
- `feat`: 新功能
- `fix`: 修復
- `docs`: 文件更新
- `style`: 程式碼格式
- `refactor`: 重構
- `test`: 測試
- `chore`: 建構/工具

---

## 📄 開源協議

本專案基於 [MIT License](LICENSE) 開源。

Copyright (c) 2026 DesignTaste-CLI

---

<div align="center">

**讓每一行程式碼都有品味** 🧠✨

[![GitHub](https://img.shields.io/badge/GitHub-gitstq%2FDesignTaste--CLI-blue?logo=github)](https://github.com/gitstq/DesignTaste-CLI)

</div>