# Feynman Learning Hub

> 类 NotebookLM 的双模态智能学习系统 · 融合费曼学习法 + AI 模拟面试 + 间隔复习 · 专为 ADHD 友好设计

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 项目简介

学了就忘？面试答不上来？

Feynman Learning Hub 是一个 AI 驱动的主动学习工具：你上传学习资料，AI 帮你拆解成大纲和思维导图，然后你用费曼学习法跟 AI 对话验证理解程度，再用模拟面试官做压力测试，最后通过间隔复习巩固薄弱环节。所有学习数据自动写回 Notion，形成完整的"学→考→复习"闭环。

**它解决的核心问题**：被动阅读给了你"我懂了"的错觉。真正的理解必须经过"用自己的话讲出来"的检验。

---

## 核心功能

### 学习模块
- **AI 文档解析**：上传 PDF / 视频文稿，自动生成大纲 + 大白话翻译 + 溯源标注
- **思维导图**：基于资料自动生成 Mermaid 思维导图，节点可点击直接进入费曼对话
- **费曼学习对话**：5 轮框架引导你用自己的话解释概念，AI 实时识别理解缺口
- **掌握度评分**：基于对话质量自动生成 0-100 掌握度评分

### 考核模块
- **模拟面试官**：基于学习资料生成面试题，难度自动从概念理解 → 逻辑分析 → 应用场景递增
- **追问机制**：模糊回答自动追问要求具体化，错误回答引导而非直接给答案
- **评分报告**：每道题得分 + 反馈 + 漏掉的知识点 + 整体优势和改进建议

### 复习模块
- **间隔复习提醒**：基于艾宾浩斯遗忘曲线（1/3/7/14/30 天）自动安排复习
- **掌握度雷达图**：按知识领域可视化你的薄弱点
- **学习热力图**：GitHub 风格的 90 天学习活跃度可视化

### Dashboard
- 顶部统计栏：今日学习时长 / 今日 session / 连续天数 / 待复习项目
- 学习热力图 + 掌握度雷达图 + 今日复习提醒
- 资料卡片列表（带学习状态和掌握度进度）

### ADHD 友好设计
- **「只学5分钟」入口**：最低门槛启动，回答一个问题就算完成今日任务
- **正计时不倒计时**：呈现"我已经学了多久"而不是"还剩多少"
- **PokeFocusPet 宠物伴侣**：自动跟随学习状态，完成学习获得 EXP 升级，连续学习有火焰标记
- **只奖励不惩罚**：断了一天不扣分不降级，宠物只说"欢迎回来"

---

## 效果

![Feynman Learning Hub — AI 学习 / 对话界面](./app/%20image/ai-chat.png)

![Feynman Learning Hub — 模拟面试](./app/%20image/interview.png)

![Feynman Learning Hub — 学习 Dashboard](./app/%20image/learning%20dashborad.png)

---
## 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| 前端框架 | Next.js 15 (App Router) | 全栈一体化 |
| UI | Tailwind CSS | 深色赛博朋克主题 |
| AI SDK | Vercel AI SDK | 统一的 streaming 接口 |
| 文档解析 + 费曼对话 | Gemini 2.5 Flash | 长上下文 + 低延迟 |
| 面试考核 + 评分 | DeepSeek Chat | 推理判断能力强 |
| 数据存储 | Notion API | 与 PM 群体已有工具链集成 |
| 思维导图 | Mermaid.js | 前端渲染轻量方案 |
| 部署 | Vercel | 零配置 + 全球加速 |

---

## 多模型协作架构

```
┌─────────────────────────────────────────┐
│           前端 (Next.js + Tailwind)      │
│     学习页面 / Dashboard / Case Study    │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│              API 路由层                  │
│  /api/chat       (费曼对话)             │
│  /api/interview  (面试对话)             │
│  /api/interview/evaluate  (面试评分)    │
│  /api/feynman/generate-note  (费曼笔记) │
│  /api/knowledge/[id]  (知识条目)        │
│  /api/review/today  (今日复习)          │
│  /api/stats/heatmap  (学习热力图)       │
│  /api/stats/radar  (掌握度雷达图)       │
└──────────────┬──────────────────────────┘
               │
       ┌───────┴────────┐
       ▼                ▼
┌──────────────┐  ┌──────────────┐
│ Gemini 2.5   │  │ DeepSeek Chat│
│ Flash        │  │              │
│              │  │ 面试考核     │
│ 文档解析     │  │ 评分报告     │
│ 费曼对话     │  │              │
└──────┬───────┘  └──────┬───────┘
       │                 │
       └────────┬────────┘
                ▼
       ┌─────────────────┐
       │   Notion API    │
       │                 │
       │ 知识输入库       │
       │ 学习会话与考核库 │
       └─────────────────┘
```

---

## 项目结构

```
my-ai-portfolio/
├── app/
│   ├── api/
│   │   ├── chat/route.ts              # 费曼对话 (Gemini)
│   │   ├── interview/
│   │   │   ├── route.ts               # 面试对话 (DeepSeek)
│   │   │   ├── evaluate/route.ts      # 面试评分
│   │   │   └── save-report/route.ts   # 写入 Notion
│   │   ├── feynman/
│   │   │   └── generate-note/route.ts # 费曼笔记生成
│   │   ├── knowledge/
│   │   │   ├── [id]/route.ts          # 知识条目详情
│   │   │   ├── ingest/route.ts        # 文档入库
│   │   │   └── progress/route.ts      # 学习进度
│   │   ├── review/today/route.ts      # 今日复习
│   │   ├── stats/
│   │   │   ├── heatmap/route.ts       # 学习热力图
│   │   │   ├── radar/route.ts         # 掌握度雷达图
│   │   │   └── daily/route.ts         # 每日统计
│   │   └── notion/update-status/route.ts
│   ├── learning/
│   │   └── page.tsx                   # 学习页面（双栏布局）
│   ├── knowledge/
│   │   └── page.tsx                   # Dashboard
│   ├── projects/
│   │   └── feynman-hub/page.tsx       # Case Study 详情页
│   ├── components/
│   │   ├── PokeFocusPet.tsx           # 宠物伴侣组件
│   │   ├── Heatmap.tsx                # 学习热力图
│   │   ├── RadarChart.tsx             # 掌握度雷达图
│   │   ├── MermaidBlock.tsx           # 思维导图
│   │   ├── FeynmanChat.tsx            # 费曼对话
│   │   └── InterviewMode.tsx          # 面试模式
│   └── page.tsx                       # 首页
├── lib/
│   ├── notion-client.ts               # Notion API 封装
│   ├── ai-models.ts                   # 模型调用封装
│   └── prompts/                       # System prompts
│       ├── feynman.ts
│       └── interview.ts
└── public/
    └── images/feynman-hub/            # Case Study 截图
```

---

## 快速开始

### 环境要求
- Node.js 18+
- pnpm / npm / yarn
- Notion 账号 + 集成 token
- Gemini API key
- DeepSeek API key

### 安装

```bash
git clone https://github.com/mengxingG/feynman-learning-hub.git
cd <your project floder>
pnpm install
```

### 环境变量

在项目根目录创建 `.env.local`：

```env
# Gemini (费曼对话 + 文档解析)
GEMINI_API_KEY=your_gemini_key
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key

# DeepSeek (面试考核 + 评分)
DEEPSEEK_API_KEY=your_deepseek_key

# Notion API
NOTION_API_KEY=your_notion_token
NOTION_DATABASE_ID_KNOWLEDGE=your_knowledge_db_id
NOTION_DATABASE_ID_SESSION=your_session_db_id
```

### Notion 数据库结构

需要在 Notion 中创建两个数据库：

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

### 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:3000

---

## 部署

推荐部署到 Vercel：

1. Fork 本仓库
2. 在 Vercel 中导入项目
3. 配置环境变量（同 `.env.local`）
4. 部署完成

注意事项：
- Vercel Hobby 计划 serverless 函数超时 10 秒，长任务必须用 streaming
- 生产环境不需要 `HTTPS_PROXY`，本地开发才需要

---

## 设计决策

如果你对这个项目背后的产品设计、技术选型、踩坑经历感兴趣，可以查看完整的 Case Study：

[→ Feynman Hub Case Study](https://www.mengxing-ai.it.com/projects/feynman-hub)

里面详细讲了：
- 为什么选 Gemini + DeepSeek 双模型协作
- 为什么用 Notion 而不是自建数据库
- Prompt 设计的 5 轮框架是怎么迭代出来的
- 主动砍掉了哪些功能，为什么
- ADHD 友好设计的反直觉决策
- 开发过程中的真实踩坑

---

## 关于作者

4 年 AI 产品经理，之前负责金融风控 AI 系统。Vibe Coding 重度实践者，用 Cursor + Claude 完成了这个项目从 0 到 1 的开发。

- 个人网站：[mengxing-ai.it.com](https://www.mengxing-ai.it.com)
- GitHub：[@mengxingG](https://github.com/mengxingG)

---

## License

MIT License - 详见 [LICENSE](LICENSE) 文件

---

## 致谢

- 灵感来自 [NotebookLM](https://notebooklm.google.com/)
- 费曼学习法源自物理学家 Richard Feynman
- 感谢 [Cursor](https://cursor.sh/) 和 [Claude](https://claude.ai/) 让独立开发成为可能

---

**如果这个项目对你有帮助，欢迎 Star ⭐**
