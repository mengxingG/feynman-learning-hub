<div align="center">

# 🦉 Feynman Learning Hub

**把「学了就忘」变成一条持续进化的学习闭环**

[在线 Demo](#) · [Case Study](https://www.mengxing-ai.it.com/projects/feynman-hub) · [English](#)

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

<br/>

*<screenshot here>*

<sub>部署在线 Demo 后，将上方替换为产品主界面截图链接。</sub>

</div>

---

## 价值主张

Feynman Learning Hub 是一个 **AI 驱动的主动学习系统**，融合费曼学习法、模拟面试、间隔复习和掌握度追踪。把「学 → 考 → 复习」三个环节做成闭环，让你不再「学完就忘」。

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

## 核心闭环

```mermaid
flowchart LR
  A[上传资料] --> B[AI 解析<br/>Gemini Flash]
  B --> C[费曼对话<br/>5 轮框架]
  C --> D[掌握度评分]
  D --> E[模拟面试<br/>DeepSeek]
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

## 设计决策

如果你关心产品设计、双模型选型、Prompt 迭代和踩坑过程，请看完整 Case Study：

**[→ Feynman Hub Case Study](https://www.mengxing-ai.it.com/projects/feynman-hub)**

其中包含：为何 Gemini + DeepSeek 分工、为何用 Notion、5 轮费曼框架如何迭代、砍掉的功能与 ADHD 相关决策等。

---

## 技术栈

- **前端**：Next.js 15（App Router）、Tailwind CSS、Vercel AI SDK（streaming）
- **模型**：Gemini 2.5 Flash（解析 + 费曼对话）、DeepSeek Chat（面试与评分）
- **数据**：Notion API（知识库 + 会话/考核）
- **可视化**：Mermaid.js（思维导图）、雷达图与热力图
- **部署**：Vercel

<details>
<summary>多模型与 API 分层（展开）</summary>

```
┌─────────────────────────────────────────┐
│           前端 (Next.js + Tailwind)      │
│     学习页面 / Dashboard / Case Study    │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│              API 路由层                  │
│  /api/chat · /api/interview · evaluate  │
│  /api/knowledge · /api/review · /stats    │
└──────────────┬──────────────────────────┘
       ┌───────┴────────┐
       ▼                ▼
┌──────────────┐  ┌──────────────┐
│ Gemini Flash │  │ DeepSeek     │
│ 解析 / 费曼   │  │ 面试 / 评分   │
└──────┬───────┘  └──────┬───────┘
       └────────┬────────┘
                ▼
       ┌─────────────────┐
       │   Notion API    │
       └─────────────────┘
```

</details>

---

## 快速开始

**环境**：Node.js 18+，包管理器任选（示例为 pnpm），以及 Gemini / DeepSeek / Notion 凭据。

```bash
git clone https://github.com/mengxingG/feynman-learning-hub.git
cd feynman-learning-hub
pnpm install
```

在项目根目录创建 `.env.local`：

```env
# Gemini（费曼对话 + 文档解析）
# 若使用兼容 OpenAI 的代理，可配置 GOOGLE_GEMINI_BASE_URL
GEMINI_API_KEY=your_gemini_key
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key

# DeepSeek（面试考核 + 评分）
DEEPSEEK_API_KEY=your_deepseek_key

# Notion
NOTION_API_KEY=your_notion_token
NOTION_DATABASE_ID_KNOWLEDGE=your_knowledge_db_id
NOTION_DATABASE_ID_SESSION=your_session_db_id

# 本地开发如需代理（生产环境通常不需要）
# HTTPS_PROXY=http://127.0.0.1:7897
```

```bash
pnpm dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

<details>
<summary>Notion 数据库字段（展开）</summary>

**知识输入库 (Knowledge Base)**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| 资料名称 | title | 文档标题 |
| 资料类型 | select | PDF/YouTube/网页文章/视频链接/PRD |
| 学习状态 | status | 未开始/进行中/已完成 |
| 难度星级 | select | 难度评级 |
| 核心关键词 | multi_select | 标签分类 |
| 资料来源 | url | 原始链接 |
| 核心知识提炼 | rich_text | AI 生成的大纲 |
| 建议学习时长 | number | 预估时长（分钟） |
| 学习会话与考核 | relation | 关联会话库 |

**学习会话与考核库**

| 字段名 | 类型 | 说明 |
|--------|------|------|
| 会话名称 | title | 格式：日期-资料标题 |
| 学习日期 | date | 学习日期 |
| 关联资料 | relation | 反向关联知识库 |
| 专注时长 | number | 分钟数 |
| 掌握度评分 | number | 0-100 |
| 学习状态 | status | 待复习/进行中/已完成 |
| AI详细反馈 | rich_text | 评分摘要 |

</details>

---

## 截图展示

> 以下为预留位，可替换为仓库内图片路径或外链。

| 学习页面 |
|:--------:|
| ![Feynman Learning Hub — 学习页面](./app/%20image/ai-chat.png) |

| 面试报告 |
|:--------:｜
| ![Feynman Learning Hub — 面试报告](./app/%20image/interview.png) |

｜ Dashboard |
|:---------:|
｜*<截图：Dashboard>* |
 ![Feynman Learning Hub — Dashboard](./app/%20image/learning%20dashborad.png) |
路径相对仓库根目录；目录名与文件名中的空格在 Markdown 链接里已编码为 `%20`。

---

## 部署

1. Fork 本仓库并在 Vercel 导入  
2. 配置与 `.env.local` 相同的环境变量  
3. 生产环境一般不需要 `HTTPS_PROXY`；注意 Hobby 计划函数超时，长任务需 streaming  

---

## 项目结构（节选）

```
feynman-learning-hub/
├── app/
│   ├── api/          # chat, interview, knowledge, review, stats, notion …
│   ├── learning/     # 学习页
│   ├── knowledge/    # Dashboard
│   └── components/   # PokeFocusPet、面试与费曼相关 UI 等
├── lib/              # Notion、模型与工具函数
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
