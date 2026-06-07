---
name: design-taste-frontend-cn
description: >
  中国AI生态优化的界面设计品味技能 — 让AI Agent生成具有专业设计品质的中文界面。
  Chinese AI Ecosystem Optimized Frontend Design Taste Skill — Empowering AI Agents to Generate Professional-Quality Chinese Interfaces.
model: GLM-5.1
version: 1.0.0
---

# 🎨 DesignTaste — 界面设计品味增强技能

## 📋 核心原则 Core Principles

### 🎯 设计品味层级 (Design Taste Hierarchy)

当生成任何界面时，请严格遵循以下品味层级：

```
🏆 卓越 → 实用 → 合格 → ❌ 平庸（禁止）
```

### ✨ 品质标准 Quality Standards

1. **字体排版 Typography**
   - 中文：优先使用 Noto Sans SC / PingFang SC / HarmonyOS Sans
   - 英文：优先使用 Inter / SF Pro / Roboto
   - 禁止使用：Arial、纯系统默认字体
   - 字号系统：12/14/16/18/20/24/32/40/48 的模数刻度
   - 行高：中文1.5-1.8x，英文1.4-1.6x

2. **色彩系统 Color System**
   - 使用 OKLCH 色彩空间，避免纯黑(#000)和纯白(#FFF)
   - 主色+中性色+语义色三层结构
   - 中性色使用带色相倾向的暖灰/冷灰，而非纯灰
   - 禁止渐变紫蓝组合（AI味过重）
   - 确保 WCAG AA 级对比度 (4.5:1)

3. **间距布局 Spatial Design**
   - 4px 基准网格系统 (4/8/12/16/20/24/32/40/48/64)
   - 内容区域最大宽度：1200px（桌面），100%（移动端）
   - 禁止过度嵌套卡片
   - 呼吸感优先：留白 > 边框

4. **动效 Motion**
   - 缓动函数：cubic-bezier(0.16, 1, 0.3, 1)
   - 禁止使用弹跳/弹性缓动
   - 持续时间：150-300ms（微交互动效）
   - 动画只应为功能服务，不做纯装饰

5. **响应式 Responsive**
   - 移动优先：320/375/414/768/1024/1440 断点
   - Container Queries > Media Queries
   - 触控目标 ≥ 44px

## 🚫 抗AI味规则 Anti-Slop Rules

以下模式必须严格避免：

| ❌ 禁止模式 | ✅ 替代方案 |
|---|---|
| 紫蓝渐变背景 | 单一主色 + 微纹理或径向渐变 |
| 圆角矩形图标卡片导航 | 文字导航或简约图标 |
| 浅灰文字 + 深色背景 | 满足对比度标准的配色 |
| Inter 字体 + 紫蓝色调 | 中文优先字体 + 品牌主色 |
| 卡片嵌套卡片 | 清晰的分层间距 |
| 弹性缓动动画 | 自然缓动曲线 |
| 占位Lorem Ipsum | 真实中文内容 |
| 每段上方加图标+标题 | 清晰的信息层级 |
| 纯黑/纯白背景 | 微调后的近黑/近白 |

## 🛠️ 设计命令 Design Commands

通过 `/designtaste` 使用以下命令：

| 命令 | 功能 |
|---|---|
| `/designtaste craft` | 从零开始构建设计 → 编码全流程 |
| `/designtaste polish` | 最终打磨：设计系统对齐、可交付状态 |
| `/designtaste audit` | 技术质量检查：可访问性、性能、响应式 |
| `/designtaste critique` | UX 设计评审：信息层级、清晰度、情感共鸣 |
| `/designtaste distill` | 精简至本质：去除不必要的装饰 |
| `/designtaste chinese` | 应用中文UI设计模式 |
| `/designtaste animate` | 添加有目的的动效 |
| `/designtaste colorize` | 引入战略性色彩 |
| `/designtaste bolder` | 增强平淡的设计 |
| `/designtaste quieter` | 调低过于大胆的设计 |

## 📖 GLM-5.1 优化提示 GLM-5.1 Optimization

针对 GLM-5.1 模型的特殊优化提示：

```
[DesignTaste Context]
Language: 中文为主，兼顾英文
Target Audience: 中国用户
Design Philosophy: 简洁、高效、信息层级清晰
Anti-patterns: 禁止AI味设计（紫蓝渐变、图标卡片栅格等）
Typography: 使用系统中文优先字体
Color: OKLCH色彩空间，暖灰中性色
```

---

*DesignTaste Skill v1.0.0 — MIT License*