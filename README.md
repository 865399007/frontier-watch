# Frontier Watch

使用 TypeScript 和 Three.js 构建的交互式三维微缩场景。地形、植被、建筑和水面由程序生成，支持鼠标和触屏操作。

## 本地预览

需要 Node.js 18 或更高版本，以及支持 WebGL 2 的浏览器。在项目根目录运行以下命令，然后打开终端显示的本地地址。

```sh
npm ci
npm run dev
```

## 测试与构建

```sh
npm test
npm run build
```

构建产物位于 `dist/`。部署到静态服务器时，将整个目录一并上传。离线查看可直接打开 `dist/林间哨站.html`，其中已包含渲染所需的资源。

## 静态部署

运行 `npm run build:pages` 生成 GitHub Pages 版本。该版本将模型拆分为独立资源，浏览器可单独缓存。需要单文件离线预览时使用 `npm run build`。

## 本地数据

页面将配置和使用记录保存在当前浏览器。调试模式不会写入正式记录。测试不同配置时，建议使用独立的浏览器配置文件。
