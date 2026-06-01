<div align="center">

# 🦉 Feynman Learning Hub

**把「学了就忘」变成一条持续进化的学习闭环**

[在线 Demo](#) · [Case Study](https://www.mengxing-ai.it.com/projects/feynman-hub) · [English](#)

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 项目简介

学了就忘？面试答不上来？

Feynman Learning Hub 是一个 AI 驱动的主动学习工具：你上传学习资料，AI 帮你拆解成大纲和思维导图；你用费曼学习法与 AI 对话验证理解，再用模拟面试官做压力测试，最后通过间隔复习巩固薄弱环节。学习数据写回 Notion，形成完整的「学 → 考 → 复习」闭环。

**核心问题**：被动阅读容易带来「我懂了」的错觉；真正的理解需要「用自己的话讲清楚」。

![Feynman Learning Hub — 学习页面](./app/%20image/ai-chat.png) 
![Feynman Learning Hub — 面试模式](./app/%20image/interview.png) 
![Feynman Learning Hub — Dashboard](./app/%20image/learning%20dashborad.png)


---

## 价值主张

Feynman Learning Hub 是 **AI 驱动的主动学习系统**，融合费曼学习法、模拟面试、间隔复习与掌握度追踪，把「学 → 考 → 复习」串成闭环，减少「学完就忘」。

---

## 它不只是另一个学习工具

| 维度 | 传统学习工具 | Feynman Learning Hub |
|------|--------------|----------------------|
| 学习方式 | 被动阅读笔记 | 费曼式主动复述 + AI 实时反馈 |
| 理解验证 | 自己感觉懂了 | AI 评分 + 知识盲点定位 |
| 面试准备 | 单独练面试题 | 学完直接进「面试场」，难度递增 |
| 复习机制 | 想起来才复习 | 艾宾浩斯曲线自动提醒 |
| 数据归属 | 锁在产品里 | 写回 Notion 知识库 |
| ADHD 友好 | 几乎为零 | 5 分钟最低门槛 + 只奖励不惩罚 |

---

## 核心闭环（技术流）

```mermaid
flowchart LR
  A[上传资料] --> B[AI 解析<br/>可选 Gemini / DeepSeek / Qwen]
  B --> C[费曼对话<br/>5 轮框架]
  C --> D[掌握度评分]
  D --> E[模拟面试<br/>DeepSeek V4-Pro]
  E --> F[评分报告 + 知识盲点]
  F --> G[间隔复习提醒]
  G --> H[(Notion 知识库)]
  H -.->|沉淀与下一轮学习| A
```

---

## 五大核心模块

| 模块 | 说明 |
|------|------|
| 📄 **AI 文档解析** | 大白话翻译 + 溯源，把长资料变成可学结构 |
| 💬 **费曼学习对话** | 5 轮框架引导用自己的话讲清楚，实时暴露缺口 |
| 🎤 **模拟面试官** | 基于资料出题，难度从概念 → 分析 → 应用自动递增 |
| 📊 **掌握度追踪** | 雷达图 + 热力图，薄弱点与学习节奏一眼可见 |
| 🐾 **ADHD 友好系统** | PokeFocusPet 伴侣 +「只学 5 分钟」入口，正反馈优先 |

---

## 功能详解

### 学习模块

- **AI 文档解析**：上传 PDF / 视频文稿，生成大纲、大白话翻译与溯源标注
- **思维导图**：基于资料生成 Mermaid 思维导图，节点可点击进入费曼对话
- **费曼学习对话**：5 轮框架引导用自己的话解释概念，AI 实时识别理解缺口
- **掌握度评分**：根据对话质量生成 0–100 掌握度评分

### 考核模块

- **模拟面试官**：基于资料生成面试题，难度从概念理解 → 逻辑分析 → 应用场景递增
- **追问机制**：回答模糊则追问具体化；答错时引导而非直接给答案
- **评分报告**：每题得分、反馈、遗漏知识点，以及整体优势与改进建议

### 复习模块

- **间隔复习提醒**：按艾宾浩斯曲线（1 / 3 / 7 / 14 / 30 天）安排复习
- **掌握度雷达图**：按知识领域展示薄弱点
- **学习热力图**：GitHub 风格的 90 天学习活跃度

### Dashboard

- **顶部统计**：今日学习时长、今日 session、连续天数、待复习项
- **可视化**：学习热力图、掌握度雷达图、今日复习提醒
- **资料列表**：卡片展示学习状态与掌握度进度

### ADHD 友好设计

- **「只学 5 分钟」入口**：低门槛启动，答一题即可算完成当日任务
- **正计时不倒计时**：强调「已经学了多久」，而非「还剩多久」
- **PokeFocusPet**：随学习状态变化，完成学习获得 EXP，连续学习有火焰标记
- **只奖励不惩罚**：中断不扣分不降级，提示「欢迎回来」

---

## 设计决策

若你关心产品设计、双模型选型、Prompt 迭代与踩坑过程，可阅读完整 Case Study：

**[→ Feynman Hub Case Study](https://www.mengxing-ai.it.com/projects/feynman-hub)**

内容涵盖：多模型分工、为何选用 Notion、5 轮费曼框架的迭代、砍掉的功能，以及 ADHD 相关决策等。

---
### 产品架构闭环

五个模块沿环依次衔接，虚线表示与中心「统一学习记忆引擎」的驱动与沉淀。

```mermaid
flowchart TB
  C(("🦉 Feynman Learning Hub<br/>统一的学习记忆引擎<br/>📚 文档理解 · 🎯 掌握度 · 📊 盲点"))

  subgraph ring[环形模块]
    direction LR
    M1["01 · 资料解析<br/>大白话翻译 + 溯源"] --> M2["02 · 费曼学习<br/>5 轮主动复述"] --> M3["03 · 模拟面试<br/>难度自动递增"] --> M4["04 · 评分报告<br/>知识盲点定位"] --> M5["05 · 间隔复习<br/>艾宾浩斯曲线"] --> M1
  end

  C -.-> M1
  C -.-> M2
  C -.-> M3
  C -.-> M4
  C -.-> M5
```

<p align="center"><sub>实线箭头：闭环主路径；虚线：各模块与统一引擎之间的数据与评分回流。</sub></p>

<br/>

*<screenshot here>*

<sub>部署在线 Demo 后，将上方替换为产品主界面截图链接。</sub>

</div>
---
## 技术栈

- **前端**：Next.js 15（App Router）、Tailwind CSS、Vercel AI SDK（streaming）
- **模型**：DeepSeek V4-Pro（默认）、Gemini 3.5 Flash、Qwen3.7-Max（学习页可切换）
- **数据**：Notion API（知识库 + 会话 / 考核）
- **可视化**：Mermaid.js（思维导图）、雷达图与热力图
- **部署**：Vercel

<details>
<summary>多模型与 API 分层（展开）</summary>

学习页与资料解析支持三档模型切换，默认 **DeepSeek V4-Pro**；Gemini 限流时自动降级至 DeepSeek。

| 模型 | baseURL | model id |
|------|---------|----------|
| DeepSeek V4-Pro | `https://api.deepseek.com` | `deepseek-v4-pro` |
| Gemini | `https://generativelanguage.googleapis.com/v1beta/openai/` | `gemini-3.5-flash` |
| Qwen3.7-Max | `https://dashscope.aliyuncs.com/compatible-mode/v1` | `qwen3.7-max` |

```
┌─────────────────────────────────────────┐
│           前端 (Next.js + Tailwind)      │
│     学习页面 / Dashboard / Case Study    │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│              API 路由层                  │
│  /api/chat · /api/interview · evaluate   │
│  /api/knowledge · /api/review · /stats   │
└──────────────┬──────────────────────────┘
   ┌───────────┼───────────┐
   ▼           ▼           ▼
┌────────┐ ┌────────┐ ┌────────┐
│DeepSeek│ │ Gemini │ │  Qwen  │
│ V4-Pro │ │3.5 Flash│ │3.7-Max │
│ 默认   │ │ 解析   │ │ 可选   │
└───┬────┘ └───┬────┘ └───┬────┘
    └──────────┼──────────┘
               ▼
       ┌─────────────────┐
       │   Notion API    │
       └─────────────────┘
```

配置集中在 `lib/llm-config.ts` 与 `lib/llm-providers.ts`（OpenAI 兼容端点，对齐 [interview-os](https://github.com/mengxingG/interview-os) 约定）。

</details>

---

## 快速开始

**环境**：Node.js 18+；包管理器任选（示例为 pnpm）；需准备 DeepSeek、Gemini、Notion 凭据；使用 Qwen 时需配置 DashScope。

```bash
git clone https://github.com/mengxingG/feynman-learning-hub.git
cd feynman-learning-hub
pnpm install
```

在项目根目录创建 `.env.local`：

```env
# DeepSeek V4-Pro（默认：费曼对话 + 面试考核 + 评分）
DEEPSEEK_API_KEY=your_deepseek_key
DEEPSEEK_BASE_URL=https://api.deepseek.com
DEEPSEEK_PRO_MODEL=deepseek-v4-pro

# Gemini 3.5 Flash（可选：费曼对话 + 文档解析）
GEMINI_API_KEY=your_gemini_key
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key
GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/
GEMINI_FLASH_MODEL=gemini-3.5-flash
# 原生 REST / PDF 视觉解析 / 语音转写（与 OpenAI 兼容端点分开）
# GOOGLE_GEMINI_BASE_URL=https://generativelanguage.googleapis.com/v1beta

# Qwen3.7-Max（可选：费曼对话 + 文档解析）
DASHSCOPE_API_KEY=your_dashscope_key
DASHSCOPE_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1
QWEN_MAX_MODEL=qwen3.7-max

# Notion
NOTION_API_KEY=your_notion_token
NOTION_DATABASE_ID_KNOWLEDGE=your_knowledge_db_id
NOTION_DATABASE_ID_SESSION=your_session_db_id

# 本地开发如需代理（生产环境通常不需要）
# GOOGLE_AI_USE_PROXY=1
# GOOGLE_AI_PROXY_URL=http://127.0.0.1:7897
```

```bash
pnpm dev
```

浏览器访问 [http://localhost:3000](http://localhost:3000)。

<details>
<summary>Notion 数据库字段（展开）</summary>

**知识输入库 (Knowledge Base)**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| 资料名称 | title | 文档标题 |
| 资料类型 | select | PDF / YouTube / 网页文章 / 视频链接 / PRD |
| 学习状态 | status | 未开始 / 进行中 / 已完成 |
| 难度星级 | select | 难度评级 |
| 核心关键词 | multi_select | 标签分类 |
| 资料来源 | url | 原始链接 |
| 核心知识提炼 | rich_text | AI 生成的大纲 |
| 建议学习时长 | number | 预估时长（分钟） |
| 学习会话与考核 | relation | 关联会话库 |

**学习会话与考核库**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| 会话名称 | title | 格式：日期 - 资料标题 |
| 学习日期 | date | 学习日期 |
| 关联资料 | relation | 反向关联知识库 |
| 专注时长 | number | 分钟数 |
| 掌握度评分 | number | 0–100 |
| 学习状态 | status | 待复习 / 进行中 / 已完成 |
| AI 详细反馈 | rich_text | 评分摘要 |

</details>

## 部署

1. Fork 本仓库并在 Vercel 导入项目  
2. 配置与 `.env.local` 一致的环境变量  
3. 生产环境一般不需要 `HTTPS_PROXY`；Hobby 计划需注意函数超时，长任务请使用 streaming  

---

## 项目结构（节选）

```
feynman-learning-hub/
├── app/
│   ├── api/          # chat, interview, knowledge, review, stats, notion …
│   ├── learning/     # 学习页
│   ├── knowledge/    # Dashboard
│   └── components/   # PokeFocusPet、面试与费曼相关 UI 等
├── lib/              # Notion、llm-config / llm-providers / chat-models 等
└── public/
```

---

## 关于作者

4 年 AI 产品经理，曾负责金融风控 AI 系统；Vibe Coding 实践者，用 Cursor + Claude 完成从 0 到 1。

- 网站：[mengxing-ai.it.com](https://www.mengxing-ai.it.com)
- GitHub：[@mengxingG](https://github.com/mengxingG)

---

## License

MIT — 见 [LICENSE](LICENSE)。

---

## 致谢

- 灵感来自 [NotebookLM](https://notebooklm.google.com/)
- 费曼学习法源自 Richard Feynman
- 感谢 [Cursor](https://cursor.com/) 与 [Claude](https://claude.ai/) 让独立开发成为可能

若本项目对你有帮助，欢迎 Star ⭐
