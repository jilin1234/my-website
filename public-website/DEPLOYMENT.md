# 公共网站部署指南

## 使用GitHub Pages部署

1. 在GitHub上创建一个新仓库:
   - 访问 https://github.com/new
   - 输入仓库名称（例如：my-public-website）
   - 选择"Public"（公共）
   - 不要初始化README
   - 点击"Create repository"

2. 在本地初始化Git仓库并推送代码:
   ```bash
   cd public-website
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/my-public-website.git
   git push -u origin main
   ```

3. 启用GitHub Pages:
   - 在GitHub仓库页面，点击"Settings"选项卡
   - 向下滚动到"Pages"部分
   - 在"Source"下拉菜单中选择"main"分支
   - 点击"Save"
   - 等待几分钟，您的网站将在 https://your-username.github.io/my-public-website/ 上线

## 使用Netlify部署（替代方案）

1. 访问 https://app.netlify.com/drop 并拖放您的public-website文件夹
2. Netlify会自动部署您的网站并提供一个公共URL

## 使用Vercel部署（替代方案）

1. 安装Vercel CLI: `npm install -g vercel`
2. 在项目目录中运行: `vercel --prod`
3. 按照提示操作完成部署