---
name: glm-optimized-design
description: >
  专为GLM-5.1模型优化的设计技能 — 利用GLM-5.1的代码能力生成高品质中文界面。
  Design Skill Optimized for GLM-5.1 — Leveraging GLM-5.1's Code Capabilities for High-Quality Chinese Interfaces.
model: GLM-5.1
version: 1.0.0
---

# 🧬 GLM-5.1 优化设计技能 GLM-Optimized Design

## 🤖 GLM-5.1 模型特性适配

### 模型优势 Leverage
```
GLM-5.1 核心能力:
├── 🎯 长上下文理解 (128K tokens)
├── 🎨 代码生成质量高 (HTML/CSS/JS/React/Vue)
├── 🌐 中文理解优秀 (天然母语级)
├── 🔧 Function Calling 能力强
├── 📊 多模态理解
└── ⚡ 推理速度快
```

### 优化提示模板

```markdown
## GLM-5.1 Design Context

你是一个专业的前端设计师。请严格遵循以下设计原则：

[设计约束]
- 语言：中文为主
- 风格：简洁、现代、有呼吸感
- 受众：中国互联网用户
- 平台：Web（桌面+移动端响应式）

[禁止模式]
- × 紫蓝渐变背景
- × 圆角矩形图标卡片网格
- × Inter 字体
- × Lorem Ipsum 占位
- × 纯黑/纯白
- × 弹跳动画
- × 左文字右插画的Hero模式

[强制规范]
- ✓ 中文字体优先 (HarmonyOS Sans / PingFang SC)
- ✓ OKLCH 色彩空间
- ✓ 4px 基准间距系统
- ✓ 移动优先响应式
- ✓ WCAG AA 对比度
- ✓ 真实中文内容
- ✓ 触控目标 ≥ 44px
- ✓ Container Queries

[设计输出格式]
1. 先输出设计思路（1-2句话）
2. 再输出完整代码
3. 附上简要的设计决策说明
```

### 专有命令

| 命令 | GLM-5.1 优化效果 |
|---|---|
| `/glm craft` | 利用GLM-5.1长上下文生成完整页面 |
| `/glm refine` | 让GLM-5.1对已有代码做品味审查和优化 |
| `/glm component` | 生成单个高质量组件 |
| `/glm responsive` | GLM-5.1的响应式适配 |

---

*GLM-Optimized Design Skill v1.0.0 — MIT License*