# LogicFlow 流程设计器 Demo（Vue 3）

基于 Vue 3 + Vite + LogicFlow 的可视化流程设计器示例，适合作为简历项目与面试准备。

## 功能

- **自定义节点**：开始（绿圆）、审批（蓝矩形）、结束（红圆）
- **拖拽添加**：从左侧面板拖拽节点到画布
- **连线**：节点间拖拽连线
- **右键菜单**：删除节点/边
- **导出 JSON**：获取图数据，可对接保存接口
- **加载示例**：一键渲染示例流程

## 环境要求

- **Node.js >= 18**（推荐 18 或 20 LTS）。若当前是 Node 14，会报 `??=` 或 `base64url` 等语法错误，需先升级 Node。

## 运行

```bash
npm install
npm run dev
```

浏览器打开控制台给出的本地地址（如 http://localhost:5173）。

## 面试可答要点

1. **自定义节点**：`src/nodes/index.js` 里用 `CircleNode/CircleNodeModel`、`RectNode/RectNodeModel` 扩展，`lf.register({ type, view, model })` 注册。
2. **数据流**：`lf.getGraphData()` 导出 JSON；`lf.render(data)` 回显；可与后端接口对接做保存/加载。
3. **扩展**：使用了 `Menu`（右键菜单）、`DndPanel`（拖拽面板）、`Control`（缩放等）、`History`（撤销/重做）。

## 技术栈

- Vue 3 (Composition API)
- Vite 5
- @logicflow/core
- @logicflow/extension
