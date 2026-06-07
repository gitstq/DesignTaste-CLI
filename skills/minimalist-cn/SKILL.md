---
name: minimalist-cn-ui
description: >
  极简中文界面设计技能 — Notion/Linear风格的编辑产品UI，克制的色彩、清晰的结构。
  Minimalist Chinese UI Design Skill — Editorial Product UI (Notion/Linear Vibes), Restrained Palette, Crisp Structure.
model: GLM-5.1
version: 1.0.0
---

# 🌿 极简中文界面 Minimalist Chinese UI

## 🎯 设计哲学

```
极简 ≠ 简单
极简 = 每个像素都有其存在的理由
```

### 色彩调色板

```css
/* 极简中文调色板 */
:root {
  /* 中性色 (暖灰系) */
  --bg-base:    oklch(0.985 0.003 70);   /* 极暖白 */
  --bg-surface: oklch(0.97 0.005 70);    /* 暖灰表面 */
  --bg-elevated: oklch(0.95 0.006 70);   /* 浮层暖灰 */
  --border:     oklch(0.88 0.008 70);     /* 边框 */
  --text-secondary: oklch(0.55 0.01 70);  /* 次要文字 */
  --text-primary: oklch(0.15 0.008 70);   /* 主要文字 */

  /* 强调色 (低饱和度) */
  --accent:     oklch(0.55 0.15 250);     /* 冷静蓝 */
  --accent-soft: oklch(0.7 0.08 250);     /* 柔和强调 */

  /* 语义色 */
  --success:    oklch(0.6 0.15 150);
  --warning:    oklch(0.7 0.15 80);
  --error:      oklch(0.55 0.2 25);
}
```

### 排版系统

```
├── 标题: 24/20/18px — SemiBold
├── 正文: 14/15px — Regular
├── 辅助: 12/13px — Regular
├── 标签: 11/12px — Medium
└── 行高: 1.5-1.8 (中文)
```

### 间距系统

```
┌──── ──── ──── ──── ──── ──── ┐
│  4   8   12   16   24   32   48  │  (px)
└──── ──── ──── ──── ──── ──── ┘
```

### 适用场景

- 📝 文档/笔记类产品
- 📊 数据仪表盘
- 🛠️ 开发者工具
- 📋 项目管理界面
- ✍️ 博客/内容平台

---

*Minimalist Chinese UI Skill v1.0.0 — MIT License*