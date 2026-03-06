<template>
  <div class="designer-page">
    <aside ref="sidebarRef" class="sidebar">
      <h3>节点面板</h3>
      <p class="hint">拖拽到画布使用</p>
      <div
        v-for="node in nodeList"
        :key="node.type"
        class="dnd-node"
        @mousedown="onDndStart($event, node.type, node.label)"
      >
        {{ node.label }}
      </div>
      <div class="actions">
        <button type="button" @click="exportData">导出 JSON</button>
        <button type="button" @click="loadSample">加载示例</button>
      </div>
      <pre v-if="exportedJson" class="json-preview">{{ exportedJson }}</pre>
    </aside>
    <main ref="containerRef" class="canvas-wrap"></main>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import LogicFlow from '@logicflow/core'
import { Menu, Control } from '@logicflow/extension'
import '@logicflow/core/dist/style/index.css'
import '@logicflow/extension/lib/style/index.css'
import { registerNodes, nodeList } from './nodes'

const containerRef = ref(null)
const sidebarRef = ref(null)
const exportedJson = ref('')
let lf = null

onMounted(() => {
  nextTick(() => {
    if (!containerRef.value) return

    lf = new LogicFlow({
      container: containerRef.value,
      grid: true,
      keyboard: { enabled: true },
      edgeTextDraggable: true,
      plugins: [Menu, Control],
    })

    // 注册自定义节点（面试可答：三种节点类型，model 管数据/样式，view 管渲染）
    registerNodes(lf)

    // 右键菜单：删除节点/边
    lf.setMenuConfig({
    nodeMenu: [
      {
        text: '删除',
        callback: (node) => lf.deleteNode(node.id),
      },
    ],
    edgeMenu: [
      {
        text: '删除',
        callback: (edge) => lf.deleteEdge(edge.id),
      },
    ],
    })

    lf.render()
  })
})

// 从侧栏拖拽节点到画布（用 LogicFlow 的 dnd.startDrag）
function onDndStart(e, type, label) {
  if (!lf) return
  e.preventDefault()
  lf.dnd.startDrag({ type, text: label })
}

onBeforeUnmount(() => {
  if (lf) lf.destroy()
})

function exportData() {
  if (!lf) return
  const data = lf.getGraphData()
  exportedJson.value = JSON.stringify(data, null, 2)
}

function loadSample() {
  if (!lf) return
  const sample = {
    nodes: [
      { id: '1', type: 'start', x: 200, y: 150 },
      { id: '2', type: 'process', x: 400, y: 150, text: '审批' },
      { id: '3', type: 'end', x: 600, y: 150 },
    ],
    edges: [
      { id: 'e1', sourceNodeId: '1', targetNodeId: '2' },
      { id: 'e2', sourceNodeId: '2', targetNodeId: '3' },
    ],
  }
  lf.render(sample)
  exportedJson.value = ''
}
</script>

<style scoped>
.designer-page {
  display: flex;
  width: 100%;
  height: 100%;
}
.sidebar {
  width: 260px;
  padding: 16px;
  background: #f8fafc;
  border-right: 1px solid #e2e8f0;
  overflow: auto;
}
.sidebar h3 {
  font-size: 14px;
  color: #334155;
  margin-bottom: 8px;
}
.hint {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 12px;
}
.dnd-node {
  padding: 10px 14px;
  margin-bottom: 8px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  cursor: grab;
  font-size: 13px;
  user-select: none;
}
.dnd-node:active {
  cursor: grabbing;
}
.actions {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.actions button {
  padding: 8px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
  font-size: 13px;
}
.actions button:hover {
  background: #f1f5f9;
}
.json-preview {
  margin-top: 12px;
  padding: 10px;
  background: #1e293b;
  color: #e2e8f0;
  border-radius: 6px;
  font-size: 11px;
  max-height: 200px;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-all;
}
.canvas-wrap {
  flex: 1;
  min-width: 0;
  height: 100%;
  min-height: 0;
}
</style>
