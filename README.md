# frontier-watch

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

构建产物位于 `dist/`：

- **网页版**：部署 `dist/index.html` 与完整的 `dist/assets/`。大厅不下载战斗塔和卫兵模型，进入关卡时再加载；城镇装饰按城镇场景加载。
- **离线版**：直接打开 `dist/林间哨站.html`，该文件内嵌所需资源，不依赖同目录的 `assets/`。Windows 也可使用仓库根目录的启动脚本。

大厅的四张轻量缩略图取自当前一级塔的渲染；一级塔外观更新后可同步替换 `src/tower-icons/` 中对应的图。
