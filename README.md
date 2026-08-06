# Northstar Blog

一个适合初学者阅读的 React + Tailwind CSS 博客样例。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开终端显示的地址，通常是 <http://localhost:5173>。

## 文件从哪里开始看

1. `src/data/posts.js`：文章数据，最容易理解和修改。
2. `src/components/SpotlightCard.jsx`：一个可复用的小组件。
3. `src/App.jsx`：页面结构、分类筛选和文章弹层。
4. `src/index.css`：Tailwind 入口、设计变量及较复杂的视觉效果。

基础布局使用 Tailwind utility class（例如 `flex`、`grid`、`gap-8`）；环境光、鼠标追光和多层阴影等复杂效果集中在 CSS 中。这样既能练习 Tailwind，也不会让 JSX 被很长的样式字符串淹没。

## 常用命令

```bash
npm run dev      # 启动本地开发服务器
npm run build    # 生成用于部署的 dist 目录
npm run preview  # 在本地预览构建结果
```

`vite.config.js` 使用了 `base: "./"`，因此构建结果可以放在 GitHub Pages 的仓库子路径中。
