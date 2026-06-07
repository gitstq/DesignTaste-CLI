---
name: anti-slop-patterns
description: >
  AI生成界面抗模式检测规则 — 27条确定性反模式规则，让AI输出摆脱千篇一律的"AI味"。
  AI-Generated Interface Anti-Pattern Detection — 27 Deterministic Rules to Eliminate Generic AI Slop.
model: GLM-5.1
version: 1.0.0
---

# 🛡️ 抗AI味模式检测 Anti-Slop Pattern Detection

## 🚨 27条确定性反模式规则

### 视觉规则 (Visual Rules) 1-10

| # | 反模式 | 检测方法 | 严重程度 |
|---|---|---|---|
| 1 | 使用Inter字体 | 检查 font-family | 🔴 高 |
| 2 | 紫蓝色渐变 (`#6366f1` → `#8b5cf6` 等) | 检查 background 渐变色值 | 🔴 高 |
| 3 | 纯黑文字 `#000000` | 检查 color | 🟡 中 |
| 4 | 纯白背景 `#FFFFFF` | 检查 background-color | 🟡 中 |
| 5 | 卡片嵌套超过2层 | 检查 DOM 嵌套深度 | 🟡 中 |
| 6 | 圆角矩形图标 + 标题 + 描述的栅格 | 检查重复的 icon+text 模式 | 🔴 高 |
| 7 | 浅色文字(#999/#aaa) + 深色背景 | 检查对比度 | 🔴 高 |
| 8 | 每段头部都有居中图标 | 检查 heading+icon 模式 | 🟡 中 |
| 9 | 弹跳缓动动画 (cubic-bezier 含超范围值) | 检查 animation-timing-function | 🟢 低 |
| 10 | 纯灰中性色 (`#f0f0f0`, `#e0e0e0`) | 检查灰色彩值 | 🟡 中 |

### 布局规则 (Layout Rules) 11-18

| # | 反模式 | 检测方法 | 严重程度 |
|---|---|---|---|
| 11 | 3列等宽特性卡片 | 检查 grid-template-columns | 🟡 中 |
| 12 | Hero区域: 左文字+右插画 | 检查 hero 布局模式 | 🔴 高 |
| 13 | 背景大图+中间白色卡片内容 | 检查 overlay 模式 | 🟡 中 |
| 14 | max-width > 1440px 未限制 | 检查容器宽度 | 🟢 低 |
| 15 | 首位连续3个以上卡片 | 检查卡片密度 | 🟡 中 |
| 16 | 无响应式断点 | 检查 media queries | 🔴 高 |
| 17 | 触控目标 < 44px | 检查 button/link size | 🔴 高 |
| 18 | 内容区无留白 (padding < 16px) | 检查容器 padding | 🟡 中 |

### 内容规则 (Content Rules) 19-27

| # | 反模式 | 检测方法 | 严重程度 |
|---|---|---|---|
| 19 | 使用 Lorem Ipsum | 检查占位文本 | 🔴 高 |
| 20 | "简化管理流程"、"赋能团队" 等空话 | 检查文案模板 | 🟡 中 |
| 21 | 所有图片使用 unsplash/lorem picsum | 检查图片源 | 🟡 中 |
| 22 | 统计数字无真实来源 (98%、10x 等) | 检查数字声明 | 🟡 中 |
| 23 | 缺少 aria-label / 可访问性属性 | 检查 accessibility | 🔴 高 |
| 24 | 中文页面使用英文占位文案 | 检查语言一致性 | 🟡 中 |
| 25 | 3个以上不同 font-family 声明 | 检查字体数量 | 🟢 低 |
| 26 | 渐变叠加渐变 | 检查渐变嵌套 | 🟡 中 |
| 27 | 全页面无中文字体回退 | 检查 font stack | 🟡 中 |

## 🔧 自动修复建议

### CLI 检测命令
```bash
# 检测目录
npx designtaste detect ./src

# 检测单个文件
npx designtaste detect ./src/components/Hero.tsx

# JSON 格式输出
npx designtaste detect ./src --format json

# 详细报告
npx designtaste detect ./src --verbose
```

### 替换建议

```
🔴 高严重度: 必须修复
🟡 中严重度: 建议修复
🟢 低严重度: 选择性修复
```

---

*Anti-Slop Patterns Skill v1.0.0 — MIT License*