# Bob 的小站

> 把想法做成工具，把过程写成文章。

**在线地址：<https://gghfg.github.io/>**

这是 `gghfg.github.io` 的根页面，一个暖纸色、编辑风的小博客与项目入口。它会汇总两个可以直接使用的在线项目，并放一些关于项目实现和折腾过程的文章。

![Bob 的小站首页](docs/screenshots/home-light.png)

![帧压项目文章页](docs/screenshots/article-framepress.png)

## 这里有什么

- **博客式首页**：个人介绍、置顶项目、最新文章、自动上线的幕后笔记。
- **四篇文章**：
  - 帧压 FramePress：把视频压缩搬进浏览器
  - 小鹤双拼练习：把键位练成肌肉记忆
  - 把项目放上 GitHub Pages：根域名、构建与部署的几条笔记
  - SF6 Steam Presence：把《街霸 6》的当前状态写进 Steam 好友列表
- **项目入口**：帧压 FramePress 与小鹤双拼练习，分别位于 `/framepress/` 和 `/sppractice/`。
- **关于页**：简短介绍、站点技术栈与常用入口。
- **细节**：深浅主题切换、移动端折叠菜单、文章阅读进度条、文章目录、响应式布局、Atom 订阅与站点地图。
- **无外部依赖**：纯手写 HTML / CSS / JavaScript，无框架、无外部字体、无追踪脚本、无第三方 CDN。

## 目录结构

```text
gghfg.github.io/
├─ index.html                 首页
├─ posts.html                 文章列表
├─ projects.html              项目列表
├─ about.html                 关于
├─ posts/
│  ├─ framepress.html         帧压项目文章
│  ├─ shuangpin.html          小鹤双拼文章
│  ├─ github-pages.html       GitHub Pages 部署笔记
│  └─ sf6-steam-presence.html SF6 Steam Presence 文章
├─ assets/                    头像、项目封面、icon、文章配图
├─ styles.css                 整站样式与深浅主题变量
├─ app.js                     主题切换、移动菜单、阅读进度
├─ feed.xml                   Atom 文章订阅
├─ sitemap.xml / robots.txt   搜索与抓取信息
├─ scripts/build.mjs          组装 _site 发布目录（仅 Node 内置模块）
└─ .github/workflows/pages.yml  自动部署到 GitHub Pages
```

## 本地预览

需要 Node.js 与 Python（Python 仅用于起一个本地静态服务器）：

```powershell
node scripts/build.mjs
python -m http.server 8000 --directory _site
# 打开 http://127.0.0.1:8000/
```

也可以直接用 VS Code 的 Live Server 打开根目录的 `index.html`；站内链接使用根相对路径（如 `/posts/...`），在 `_site` 根目录下预览最准确。

## 自动部署

仓库已启用 GitHub Pages，构建方式为 **GitHub Actions**：

- 向 `main` 推送任意提交，或手动运行 `Deploy blog to GitHub Pages` 工作流；
- 工作流运行 `node scripts/build.mjs`，只把站点内容复制到 `_site`；
- 通过官方 Pages Actions 上传并发布；
- 页面地址：<https://gghfg.github.io/>。

`gghfg.github.io` 是 GitHub 的**用户站点**仓库名。它对应根域名 `https://gghfg.github.io/`；其他项目仓库（如 `framepress`、`sppractice`）自动挂在 `/framepress/`、`/sppractice/` 子路径下，互不冲突。根域名出现内容之前，需要先存在并发布这个仓库。

## 修改与扩写

- **新增文章**：在 `posts/` 下新建 HTML 页面，沿用现有文章页的结构与样式；然后在 `posts.html`、`index.html`、`feed.xml` 与 `sitemap.xml` 中添加入口。样式类 `article`、`article-header`、`prose`、`toc`、`post-nav` 已经准备好。
- **新增项目**：在首页与 `projects.html` 的 `.project-grid` 中各复制一张 `.project-card`，替换图片、标题、描述与链接。
- **改配色**：所有颜色变量都在 `styles.css` 顶部的 `:root` 与 `html[data-theme="dark"]` 中。
- **换头像 / 封面**：替换 `assets/avatar.png`、`assets/framepress.webp`、`assets/shuangpin.webp`、`assets/notes-cover.svg`。

## License

站点内容与代码采用 MIT 许可证；头像来自 Bob 的 GitHub 公开头像，项目截图来自本项目对应的在线工具。
