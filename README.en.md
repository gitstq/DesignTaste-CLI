# 🎨 DesignTaste-CLI

<div align="center">

**Lightweight AI Agent Design Taste Enhancement Toolkit — Optimized for the Chinese AI Ecosystem**

[![GitHub stars](https://img.shields.io/github/stars/gitstq/DesignTaste-CLI?style=social)](https://github.com/gitstq/DesignTaste-CLI)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node Version](https://img.shields.io/badge/node-%3E%3D18-brightgreen)](package.json)

[🇨🇳 简体中文](README.md) | [🇭🇰 繁體中文](README.zh-TW.md) | [🇺🇸 English](README.en.md)

---

> 🚫 **Say goodbye to "purple-blue gradients + Inter font + icon card grids" — the universal AI slop**
>
> DesignTaste-CLI is a **design taste enhancement skill kit** built for the Chinese AI ecosystem. Through plug-and-play SKILL.md files, it empowers Claude Code, Cursor, Codex, Trae, and other AI coding tools to generate **tasteful, breathable, non-template** Chinese interfaces.

</div>

---

## ✨ Key Features

### 🎨 Six Core Design Skills

| Skill | Install Name | Description |
|---|---|---|
| **🎯 design-taste** | `design-taste-frontend-cn` | Core taste skill — typography, color, spacing, motion specs |
| **🏮 chinese-ui** | `chinese-ui-patterns` | Chinese UI pattern library — localization-specific components |
| **🛡️ anti-slop** | `anti-slop-patterns` | **27 deterministic anti-pattern rules** — auto-detect & fix |
| **🧬 glm-optimized** | `glm-optimized-design` | **GLM-5.1 exclusive optimization** — tuned for Zhipu AI models |
| **🌿 minimalist-cn** | `minimalist-cn-ui` | Minimalist Chinese UI — Notion/Linear aesthetic |
| **🏢 enterprise-cn** | `enterprise-cn-ui` | Enterprise B2B design — admin system professional standards |

### 🚀 Differentiators

- ✅ **Native Chinese AI ecosystem support** — Deeply optimized for GLM-5.1, DeepSeek, Qwen
- ✅ **Chinese design pattern library** — Phone login, ICP filing, Chinese typography, and more
- ✅ **27 anti-pattern rules** — Deterministic detection of AI slop (purple-blue gradients, bounce easing, icon card grids)
- ✅ **6 design styles** — From minimal to enterprise, covering all scenarios
- ✅ **Multi-tool compatible** — Cursor / Claude Code / Codex / Trae / Gemini CLI / GitHub Copilot
- ✅ **One-command CLI install** — `npx designtaste install` — instant activation
- ✅ **Zero external dependencies** — Pure SKILL.md files + lightweight CLI, no third-party API calls

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- Any AI coding tool with Agent Skills support (Cursor / Claude Code / Codex / Trae, etc.)

### One-Click Install

```bash
# Recommended: use npx (auto-detects your AI tool)
npx designtaste install

# Install for a specific tool
npx designtaste install --tool cursor
npx designtaste install --tool claude
npx designtaste install --tool codex
npx designtaste install --tool trae

# Install to a specific project directory
npx designtaste install --project /path/to/your-project

# Install specific skills only
npx designtaste install --skills "design-taste,chinese-ui"
```

**Restart your AI coding tool after installation.**

### Manual Install

Alternatively, copy the skills directory directly:

```bash
# Cursor
cp -r skills/* ~/.cursor/skills/

# Claude Code (project-level)
cp -r skills/* .claude/skills/

# Codex CLI
cp -r skills/* .agents/skills/
```

---

## 📖 Detailed Usage Guide

### Skill Commands

After installation, use these commands in your AI coding tool:

```
/designtaste               View all available commands
/designtaste craft         Build from scratch — design → code workflow
/designtaste polish        Final polish — design system alignment
/designtaste audit         Technical audit — a11y/performance/responsive
/designtaste critique      UX review — hierarchy/clarity
/designtaste distill       Strip to essence
/designtaste chinese       Apply Chinese UI design patterns
/designtaste animate       Add purposeful motion
/designtaste colorize      Introduce strategic color
/designtaste bolder        Amplify boring designs
/designtaste quieter       Tone down over-designed elements

# GLM-5.1 Exclusive Commands
/glm craft                 Generate full pages using GLM-5.1's long context
/glm refine                Taste review & optimization
/glm component             Generate high-quality components
```

### CLI Tool Commands

```bash
# View version info
npx designtaste info

# List all available skills
npx designtaste list

# Detect anti-slop patterns in your code
npx designtaste detect ./src
npx designtaste detect ./src --format json
npx designtaste detect ./src --verbose

# View help
npx designtaste --help
```

### Using in Prompts

Attach this context to your AI conversations:

```
Please reference DesignTaste design standards:
- Language: Chinese (中文)
- Font stack: HarmonyOS Sans / PingFang SC
- Color space: OKLCH, warm-gray neutrals
- Spacing: 4px baseline system
- Forbidden: purple-blue gradients, Inter font, icon card grids, bounce easing
- Requirements: mobile-first responsive, WCAG AA contrast
```

---

## 🎯 Design vs AI Slop Comparison

| Dimension | ❌ AI Slop | ✅ DesignTaste Enhanced |
|---|---|---|
| Color | Purple-blue gradient `#667eea → #764ba2` | OKLCH warm-gray + brand primary |
| Typography | Inter / Arial | HarmonyOS Sans / PingFang SC |
| Layout | 3-column icon card grid | Clear hierarchy + rhythmic whitespace |
| Content | Lorem Ipsum | Real Chinese content |
| Spacing | Crowded / no system | 4px baseline grid system |
| Motion | Bounce easing | Natural easing (0.16, 1, 0.3, 1) |
| Responsive | None | Mobile-first Container Queries |
| Accessibility | Ignored | WCAG AA standards |

### Demo Page

The project includes a [design comparison demo page](examples/comparison.html) that you can open directly in your browser to see the visual difference.

---

## 💡 Design Philosophy & Roadmap

### Core Philosophy

DesignTaste-CLI is built on the principle: **Good design is not decoration — it's function**. Every design decision should have a purpose, every pixel should earn its place.

We solve the AI taste problem from three dimensions:

1. **Prevention** — Embed design standards via SKILL.md before code generation
2. **Detection** — Auto-identify issues post-generation via anti-pattern rules  
3. **Fixation** — Guide AI for targeted optimization through concrete commands

### Tech Stack Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Skill format | SKILL.md | Plug-and-play, supported by all major AI tools |
| CLI language | Node.js | Zero-dependency install, `npx` ready |
| Color space | OKLCH | Perceptually uniform, programmatically adjustable |
| Font strategy | System font stack | No external resources, optimal performance |

### Roadmap

| Version | Planned Content | Status |
|---|---|---|
| v1.0.0 | 6 core skills + CLI + trilingual README | ✅ Complete |
| v1.1.0 | Web-based online detection tool | 📝 Planning |
| v1.2.0 | VS Code extension support | 📝 Planning |
| v1.3.0 | Figma design token export | 📝 Planning |
| v2.0.0 | Community skill marketplace | 🚀 Future |

---

## 📦 Packaging & Deployment

### Global CLI Install

```bash
# From source
git clone https://github.com/gitstq/DesignTaste-CLI.git
cd DesignTaste-CLI
npm install
npm link

# Or directly from npm
npm install -g designtaste-cli
```

### As Project Dependency

```bash
npm install designtaste-cli --save-dev
```

### Compatible Environments

- **OS**: Windows / macOS / Linux
- **Node.js**: >= 18.0.0
- **AI Tools**: Cursor ≥ 0.45 / Claude Code / Codex CLI / Trae / Gemini CLI / OpenCode / GitHub Copilot

---

## 🤝 Contributing

We welcome all forms of contribution! Whether it's submitting Issues, PRs, or proposing new skill ideas.

### Steps

1. Fork the repo
2. Create feature branch: `git checkout -b feat/amazing-feature`
3. Commit changes: `git commit -m 'feat: add some amazing feature'`
4. Push: `git push origin feat/amazing-feature`
5. Open a Pull Request

### Commit Convention

Follow the [Angular Commit Convention](https://www.conventionalcommits.org/):
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style
- `refactor`: Refactoring
- `test`: Testing
- `chore`: Build/tooling

### Skill Development Guide

Want to contribute a new skill? Create a SKILL.md file following the existing format, ensuring it includes:
- YAML frontmatter (name, description, version)
- Clear references to design-taste core principles
- Specific, actionable rules (not vague suggestions)

---

## 📄 License

This project is open-sourced under the [MIT License](LICENSE).

Copyright (c) 2026 DesignTaste-CLI

---

<div align="center">

**Make every line of code tasteful** 🧠✨

[![GitHub](https://img.shields.io/badge/GitHub-gitstq%2FDesignTaste--CLI-blue?logo=github)](https://github.com/gitstq/DesignTaste-CLI)

</div>