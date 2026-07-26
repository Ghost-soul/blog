# Euler ZYX 求职个人主页

面向秋招与实习机会的个人主页，重点展示量化研究、人工智能、数据科学方向的经历、项目、技能、教育与荣誉。研究写作作为辅助内容保留。

当前版本使用 **Astro 7** 生成纯静态文件，直接部署到 Cloudflare Pages；线上不需要维护 Python、数据库、Nginx 或 VPS。

## 页面

- `/`：求职主页、经历、代表项目、能力与荣誉
- `/about`：完整个人介绍、教育和研究经历
- `/projects`：完整项目案例
- `/blog`：研究写作
- `/notes`：笔记入口
- `/tools`：在线工具预留页
- `/photos`：相册预留页
- `/rss.xml`：博客 RSS

## 本地开发

需要 Node.js 22.12 或更高版本。

```powershell
npm install
npm run dev
```

浏览器访问 `http://localhost:4321`。

提交前检查：

```powershell
npm run check
npm run build
npm run preview
```

构建产物位于 `dist/`。

## 项目结构

```text
public/                 静态资源与社交分享图
src/
  components/           通用 Astro 组件
  content/blog/         Markdown 研究文章
  data/site.ts          个人资料、经历、项目与技能
  layouts/              页面布局
  pages/                页面路由
  styles/global.css     全站样式
legacy-python/          已停用的 Python + SQLite 原型
```

`.astro/`、`dist/`、`node_modules/` 和日志均为本地生成内容，不纳入源码归档。

## 写一篇研究文章

在 `src/content/blog/` 新建 Markdown 文件，例如：

```markdown
---
title: "文章标题"
description: "用于列表和 SEO 的一句话摘要。"
publishedAt: 2026-07-26
category: "研究笔记"
tags: ["Astro", "AI"]
readTime: 5
featured: false
draft: false
---

正文从这里开始。
```

文件名就是文章 URL。例如 `my-first-post.md` 会生成 `/blog/my-first-post`。

- `draft: true`：不生成文章页面
- `featured: true`：优先作为首页主文章
- 日期使用 `YYYY-MM-DD`

## 修改个人资料

主要资料集中在：

- `src/data/site.ts`：姓名、简介、邮箱、GitHub、经历、项目、技能
- `src/content/blog/`：博客正文
- `src/styles/global.css`：全站样式

首次上线前请确认 `src/data/site.ts` 中的邮箱和 GitHub 地址真实可用。

## GitHub

当前仓库：[Ghost-soul/blog](https://github.com/Ghost-soul/blog)

```powershell
git add .
git commit -m "Update recruitment homepage"
git push origin main
```

## Cloudflare Pages 部署

在 Cloudflare Dashboard 中创建 Pages 项目并连接 GitHub 仓库：

| 配置项 | 值 |
| --- | --- |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=22.12.0` |

部署完成后，在 Pages 项目的 **Custom domains** 中添加 `eulerzyx.cc.cd`。如果域名 DNS 已由同一 Cloudflare 账户托管，Cloudflare 会引导完成所需 DNS 记录。

## 架构

```text
访问者
  ↓
eulerzyx.cc.cd
  ↓
Cloudflare CDN / Pages
  ↓
GitHub 仓库
  ↓
Windows + VS Code 本地开发
```

每次向 `main` 分支推送后，Cloudflare Pages 会自动重新构建和发布。

## 旧版本

原 Python + SQLite 原型已完整保存在 `legacy-python/`，不参与 Astro 构建。如确认不再需要，可以在后续提交中删除该目录。

## 源码归档

归档包只需包含 Git 跟踪的源码文件；恢复时解压后运行：

```powershell
npm clean-install
npm run build
```

依赖、构建产物和缓存可由上述命令重新生成，无需放入归档包。
