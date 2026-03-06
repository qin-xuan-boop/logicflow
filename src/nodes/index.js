/**
 * 自定义节点：开始、审批、结束
 * 面试可答：用 lf.register 注册，model 控制数据/样式，view 可继承默认或自定义渲染
 */
import { CircleNode, CircleNodeModel, RectNode, RectNodeModel } from '@logicflow/core'

// 开始节点 - 绿色圆
class StartNodeModel extends CircleNodeModel {
  initNodeData(data) {
    super.initNodeData(data)
    this.r = 28
    this.text = { ...this.text, value: '开始', editable: false }
  }
  getNodeStyle() {
    const style = super.getNodeStyle()
    return { ...style, fill: '#22c55e', stroke: '#16a34a' }
  }
}
class StartNodeView extends CircleNode {}

// 审批节点 - 蓝色矩形
class ProcessNodeModel extends RectNodeModel {
  initNodeData(data) {
    super.initNodeData(data)
    this.width = 100
    this.height = 50
  }
  getNodeStyle() {
    const style = super.getNodeStyle()
    return { ...style, fill: '#3b82f6', stroke: '#2563eb', radius: 6 }
  }
}
class ProcessNodeView extends RectNode {}

// 结束节点 - 红色圆
class EndNodeModel extends CircleNodeModel {
  initNodeData(data) {
    super.initNodeData(data)
    this.r = 28
    this.text = { ...this.text, value: '结束', editable: false }
  }
  getNodeStyle() {
    const style = super.getNodeStyle()
    return { ...style, fill: '#ef4444', stroke: '#dc2626' }
  }
}
class EndNodeView extends CircleNode {}

export function registerNodes(LF) {
  LF.register({
    type: 'start',
    view: StartNodeView,
    model: StartNodeModel,
  })
  LF.register({
    type: 'process',
    view: ProcessNodeView,
    model: ProcessNodeModel,
  })
  LF.register({
    type: 'end',
    view: EndNodeView,
    model: EndNodeModel,
  })
}

export const nodeList = [
  { type: 'start', text: '开始', label: '开始' },
  { type: 'process', text: '审批', label: '审批' },
  { type: 'end', text: '结束', label: '结束' },
]
