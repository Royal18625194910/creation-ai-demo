# AI 图像编辑器

一个基于 Next.js 的智能图像编辑器，集成了 TUI ImageEditor 和 AI 图像增强功能。

## 功能特性

### 🎨 图像编辑功能
- **基础编辑工具**: 裁剪、旋转、缩放、翻转
- **画笔工具**: 自由绘制和批注
- **形状绘制**: 矩形、圆形、箭头等几何图形
- **文字添加**: 支持多种字体和样式
- **滤镜效果**: 多种图像滤镜和增强效果
- **撤销/重做**: 完整的操作历史管理

### 🤖 AI 增强功能
- **AI 图像替换**: 基于文本描述智能替换图像内容
- **智能增强**: AI 驱动的图像质量提升
- **进度反馈**: 实时显示 AI 处理进度
- **错误处理**: 智能重试机制，应对网络和限流问题

### 🎯 用户体验
- **响应式设计**: 适配各种屏幕尺寸
- **Toast 通知**: 优雅的操作反馈
- **加载状态**: 流畅的加载动画和状态提示
- **直观界面**: 现代化的设计语言

## 技术栈

- **前端框架**: Next.js 13 (App Router)
- **UI 库**: React 18, TypeScript
- **样式方案**: Tailwind CSS
- **图像编辑**: TUI ImageEditor 3.15.0
- **UI 组件**: Shadcn/ui
- **通知系统**: Sonner
- **字体**: Eina (Google Fonts)

## 项目结构

```
creation-ai-demo/
├── app/
│   ├── demo/
│   │   └── page.tsx          # 演示页面
│   ├── globals.css           # 全局样式
│   ├── layout.tsx            # 应用布局
│   └── page.tsx              # 主页
├── components/
│   ├── ImageEditor.tsx       # 图像编辑器主组件
│   ├── ImageEditorClient.tsx # 客户端图像编辑器
│   └── ui/                   # UI 组件库
│       ├── button.tsx        # 按钮组件
│       ├── card.tsx          # 卡片组件
│       ├── dialog.tsx        # 对话框组件
│       └── sonner.tsx        # Toast 通知组件
├── lib/
│   ├── client-hf-api.ts      # AI API 客户端
│   ├── imageEditorTheme.ts   # 编辑器主题配置
│   └── utils.ts              # 工具函数
└── public/                   # 静态资源
```

## 开发指南

### 环境要求
- Node.js 18+
- npm/yarn/pnpm

### 安装依赖
```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 启动开发服务器
```bash
npm run dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

### 构建生产版本
```bash
npm run build
npm start
```

## AI 功能配置

项目集成了 HuggingFace/Gitee AI 图像增强功能。如需使用 AI 功能，请：

1. 配置相应的 API 密钥
2. 确保网络连接正常
3. 查看 API 使用限制和配额

## 主要组件

### ImageEditorClient
核心图像编辑器组件，负责：
- TUI ImageEditor 的初始化和配置
- 图像文件的加载和保存
- 编辑操作的撤销/重做
- 与 AI 服务的数据交互

### AI 集成
通过 `client-hf-api.ts` 实现：
- 与 AI 服务的 API 通信
- 图像数据的 Base64 编码/解码
- 错误处理和重试机制
- 进度回调和状态管理

## 设计系统

项目采用现代化的设计语言，包含：
- **色彩方案**: 以黑白灰为主的极简配色
- **字体系统**: Eina 字体，支持可变字重
- **组件库**: 基于 Shadcn/ui 的统一组件
- **响应式布局**: 适配桌面和移动设备

## 许可证

本项目基于 MIT 许可证开源。

## 贡献

欢迎提交 Issue 和 Pull Request 来改进项目。

---

**技术栈**: Next.js 13, React 18, TypeScript, Tailwind CSS, TUI ImageEditor 3.15.0  
**版本**: v2.0.0 (AI 增强版本)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
