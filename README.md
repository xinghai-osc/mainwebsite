# 星海智算 XingHai AI — 官网

「聚星成海，涌智未来」—— 星海智算（XingHai AI）官方品牌官网。

自研通用大模型与智能算力底座，从模型到应用，解决真实的产业问题。

## 技术栈

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite 7](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/) + shadcn/ui 主题
- [Framer Motion](https://www.framer.com/motion/) 交互动画
- [React Router 7](https://reactrouter.com/) 路由
- [Recharts](https://recharts.org/) 数据图表
- [lucide-react](https://lucide.dev/) 图标库
- [pnpm](https://pnpm.io/) 包管理

## 快速开始

需要 Node.js 20+ 与 pnpm。

```bash
# 安装依赖
pnpm install

# 启动开发服务器（默认 http://localhost:3000）
pnpm dev

# 生产构建（TypeScript 检查 + Vite 打包）
pnpm build

# 本地预览生产构建
pnpm preview

# 代码检查
pnpm lint
```

## 目录结构

```
├── .github/workflows/   # GitHub Actions：CI 与 Pages 部署
├── src/
│   ├── components/
│   │   ├── ui/          # shadcn/ui 组件库（40+ 组件）
│   │   └── StarRiverCanvas.tsx   # 星河流淌 Canvas 背景
│   ├── hooks/           # 自定义 Hook（如 use-mobile）
│   ├── lib/             # 工具函数（cn 等）
│   ├── pages/           # 页面级组件（Home）
│   ├── sections/        # 页面区块
│   │   ├── Navbar.tsx   # 导航栏
│   │   ├── Hero.tsx     # 首屏
│   │   ├── Marquee.tsx  # 滚动标语
│   │   ├── Stats.tsx    # 数据统计
│   │   ├── Products.tsx # 产品（星瀚 / 星澜 / 星瞳 / 星链）
│   │   ├── Tech.tsx     # 核心技术
│   │   ├── News.tsx     # 最新动态
│   │   ├── About.tsx    # 关于我们
│   │   └── Footer.tsx   # 页脚
│   ├── App.tsx          # 根组件与路由
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── index.html           # HTML 入口
├── tailwind.config.js   # Tailwind 主题配置
└── vite.config.ts       # Vite 构建与开发服务器配置
```

## CI/CD

仓库内置两套 GitHub Actions 工作流：

- **CI**（`.github/workflows/ci.yml`）：`main` 分支 push / PR 时执行
  - pnpm 安装依赖（锁定版本）
  - ESLint 代码检查
  - TypeScript 类型检查 + 生产构建
  - Node.js 20 / 22 双版本矩阵验证

- **部署**（`.github/workflows/deploy.yml`）：`main` 分支 push 时执行
  - 构建产物并上传为 GitHub Pages artifact
  - 自动部署到 GitHub Pages，`dist/` 目录为站点根目录

### GitHub Pages 部署说明

1. 仓库 **Settings → Pages**，Source 选择 **GitHub Actions**
2. 推送至 `main` 分支后，`Deploy to GitHub Pages` 工作流会自动构建并发布
3. 部署环境（Environment）名为 `github-pages`，页面 URL 在工作流运行详情中可见

## 页面区块文案

- **首屏**：聚星成海 · 涌智未来，武汉 · EST. 2023
- **产品**：星瀚（通用大模型体系）、星澜（智能算力云）、星瞳（视觉平台）、星链（智能体）
- **技术**：原生多模态、高效算力调度、端云协同推理、安全可信
- **动态**：最新发布、算力节点与合作动态

## License

内部项目，保留所有权利。
