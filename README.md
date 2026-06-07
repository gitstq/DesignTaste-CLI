# 🎨 DesignTaste-CLI

<div align="center">

**轻量级AI Agent界面设计品味增强工具集 — 专为中国AI生态优化**

[![GitHub stars](https://img.shields.io/github/stars/gitstq/DesignTaste-CLI?style=social)](https://github.com/gitstq/DesignTaste-CLI)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](package.json)

[🇨🇳 简体中文](README.md) | [🇭🇰 繁體中文](README.zh-TW.md) | [🇺🇸 English](README.en.md)

---

> 🚫 **让AI告别"紫蓝渐变 + Inter字体 + 图标卡片网格"的千篇一律**
>
> DesignTaste-CLI 是一套专为中国AI生态设计的**界面设计品味增强技能包**，通过即插即用的 SKILL.md 文件，让 Claude Code、Cursor、Codex、Trae 等主流 AI 编码工具生成**有品味、有呼吸感、非模板化**的中文界面。

</div>

---

## ✨ 核心特性

### 🎨 六大核心设计技能

| 技能名称 | 安装名 | 描述 |
|---|---|---|
| **🎯 design-taste** | `design-taste-frontend-cn` | 核心设计品味技能 — 字体/色彩/间距/动效全维度规范 |
| **🏮 chinese-ui** | `chinese-ui-patterns` | 中文界面模式库 — 中国特色UI组件与设计规范 |
| **🛡️ anti-slop** | `anti-slop-patterns` | **27条确定性抗AI味规则** — 自动检测与修复 |
| **🧬 glm-optimized** | `glm-optimized-design` | **GLM-5.1 专属优化** — 针对智谱AI模型深度调优 |
| **🌿 minimalist-cn** | `minimalist-cn-ui` | 极简中文UI — Notion/Linear 风格 |
| **🏢 enterprise-cn** | `enterprise-cn-ui` | 企业级B端设计 — 后台管理系统专业规范 |

### 🚀 差异化亮点

- ✅ **中国AI生态原生支持** — 深度优化 GLM-5.1、DeepSeek、Qwen 等国产大模型
- ✅ **中文设计模式库** — 手机号登录、ICP备案、中文字体排印等中国特色规范
- ✅ **27条反模式规则** — 确定性检测AI味设计：紫蓝渐变、弹跳动画、图标卡片栅格
- ✅ **6种设计风格** — 从极简到企业级，覆盖全场景
- ✅ **多AI工具兼容** — Cursor / Claude Code / Codex / Trae / Gemini CLI / GitHub Copilot
- ✅ **CLI一键安装** — `npx designtaste install` 即刻生效
- ✅ **零外部依赖** — 纯SKILL.md文件 + 轻量CLI，无第三方API调用

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18.0.0
- 任意支持 Agent Skills 的 AI 编码工具（Cursor / Claude Code / Codex / Trae 等）

### 一键安装

```bash
# 推荐：使用 npx 安装（自动检测你的AI工具）
npx designtaste install

# 指定AI工具安装
npx designtaste install --tool cursor
npx designtaste install --tool claude
npx designtaste install --tool codex
npx designtaste install --tool trae

# 安装到指定项目目录
npx designtaste install --project /path/to/your-project

# 仅安装特定技能
npx designtaste install --skills "design-taste,chinese-ui"
```

**安装后，重启你的 AI 编码工具即可生效。**

### 手动安装

另一种方式，直接将 skills 目录复制到对应位置：

```bash
# Cursor
cp -r skills/* ~/.cursor/skills/

# Claude Code（项目级）
cp -r skills/* .claude/skills/

# Codex CLI
cp -r skills/* .agents/skills/
```

---

## 📖 详细使用指南

### 技能命令

安装后，在AI编码工具中输入以下命令：

```
/designtaste               查看所有可用命令
/designtaste craft         从零构建 — 设计 → 编码全流程
/designtaste polish        最终打磨 — 设计系统对齐
/designtaste audit         技术审计 — 可访问性/性能/响应式
/designtaste critique      UX评审 — 信息层级/清晰度
/designtaste distill       精简至本质
/designtaste chinese       应用中文UI设计模式
/designtaste animate       添加有目的动效
/designtaste colorize      引入战略性色彩
/designtaste bolder        增强平淡设计
/designtaste quieter        调低过分设计

# GLM-5.1 专属命令
/glm craft                 利用GLM-5.1长上下文生成完整页面
/glm refine                品味审查与优化
/glm component             生成高质量组件
```

### CLI 工具命令

```bash
# 查看版本信息
npx designtaste info

# 列出所有可用技能
npx designtaste list

# 检测代码中的AI味反模式
npx designtaste detect ./src
npx designtaste detect ./src --format json
npx designtaste detect ./src --verbose

# 查看帮助
npx designtaste --help
```

### 在提示词中引用

在 AI 对话中附加以下上下文：

```
请参考 DesignTaste 设计规范生成界面：
- 语言：中文
- 字体：HarmonyOS Sans / PingFang SC
- 色彩：OKLCH 色彩空间，暖灰中性色
- 间距：4px 基准系统
- 禁止：紫蓝渐变、Inter字体、图标卡片网格、弹跳动画
- 要求：移动优先响应式，WCAG AA 对比度
```

---

## 🎯 设计与AI味的对比

| 维度 | ❌ AI味设计 | ✅ DesignTaste 增强 |
|---|---|---|
| 配色 | 紫蓝渐变 `#667eea → #764ba2` | OKLCH 暖灰 + 品牌主色 |
| 字体 | Inter / Arial | HarmonyOS Sans / PingFang SC |
| 布局 | 圆角图标+标题+描述的3列网格 | 清晰信息层级 + 有节奏的留白 |
| 内容 | Lorem Ipsum | 真实中文内容 |
| 间距 | 拥挤/无系统 | 4px 基准网格系统 |
| 动效 | 弹跳缓动 | 自然缓动 (0.16, 1, 0.3, 1) |
| 响应式 | 无 | 移动优先 Container Queries |
| 可访问性 | 忽略 | WCAG AA 标准 |

### 示例页面

项目附带了 [设计对比示例页面](examples/comparison.html)，可直接在浏览器打开查看好坏设计的直观对比。

---

## 💡 设计思路与迭代规划

### 设计理念

DesignTaste-CLI 的核心理念是：**好的设计不是装饰，而是功能**。每个设计决策都应该有目的，每个像素都应该有存在的理由。

我们从三个维度解决AI生成界面的品味问题：

1. **预防** — 通过 SKILL.md 在AI生成前植入设计规范
2. **检测** — 通过反模式规则在生成后自动识别问题
3. **修复** — 通过具体命令指导AI进行定向优化

### 技术选型

| 决策 | 选择 | 原因 |
|---|---|---|
| 技能格式 | SKILL.md | 即插即用，所有主流AI工具支持 |
| CLI语言 | Node.js | 零依赖安装，`npx` 开箱即用 |
| 色彩空间 | OKLCH | 人眼感知均匀，易于程序化调整 |
| 字体策略 | 系统字体堆栈 | 无需加载外部资源，性能最优 |

### 迭代规划

| 版本 | 计划内容 | 状态 |
|---|---|---|
| v1.0.0 | 6大核心技能 + CLI + 三语README | ✅ 已完成 |
| v1.1.0 | 网页端在线检测工具 | 📝 规划中 |
| v1.2.0 | VS Code 插件支持 | 📝 规划中 |
| v1.3.0 | Figma 设计令牌导出 | 📝 规划中 |
| v2.0.0 | 社区贡献技能市场 | 🚀 远期计划 |

---

## 📦 打包与部署指南

### CLI 全局安装

```bash
# 从源码安装
git clone https://github.com/gitstq/DesignTaste-CLI.git
cd DesignTaste-CLI
npm install
npm link

# 或直接从 npm
npm install -g designtaste-cli
```

### 作为项目依赖

```bash
npm install designtaste-cli --save-dev
```

### 兼容环境

- **操作系统**: Windows / macOS / Linux
- **Node.js**: >= 18.0.0
- **AI工具**: Cursor ≥ 0.45 / Claude Code / Codex CLI / Trae / Gemini CLI / OpenCode / GitHub Copilot

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！无论是提交 Issue、PR，还是提出新技能建议。

### 贡献步骤

1. Fork 本仓库
2. 创建特性分支: `git checkout -b feat/amazing-feature`
3. 提交更改: `git commit -m 'feat: 添加某个特性'`
4. 推送到分支: `git push origin feat/amazing-feature`
5. 提交 Pull Request

### 提交规范

请遵循 [Angular Commit Convention](https://www.conventionalcommits.org/)：
- `feat`: 新功能
- `fix`: 修复
- `docs`: 文档更新
- `style`: 代码格式
- `refactor`: 重构
- `test`: 测试
- `chore`: 构建/工具

### 技能开发指南

想贡献新技能？参考现有技能格式创建 SKILL.md 文件，确保包含：
- YAML frontmatter（name, description, version）
- 清晰的 design-taste 核心原则引用
- 具体、可执行的规则（而非模糊的建议）

---

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源。

Copyright (c) 2026 DesignTaste-CLI

---

<div align="center">

**让每一行代码都有品味** 🧠✨

[![GitHub](https://img.shields.io/badge/GitHub-gitstq%2FDesignTaste--CLI-blue?logo=github)](https://github.com/gitstq/DesignTaste-CLI)

</div>