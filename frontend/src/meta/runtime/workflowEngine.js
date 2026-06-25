// =============================
// V27 Workflow Engine FINAL（BPM + Rule融合版）
// =============================

import { writeAuditLog } from './auditEngine'
import { startNodeTimer, stopNodeTimer } from './timerEngine'

// =============================
// 主入口
// =============================

export function runWorkflow({ action, row, meta, user }) {
  const workflow = meta?.workflow
  if (!workflow) return row

  // =========================
  // 🚀 V27 BPM模式（优先）
  // =========================
  if (workflow.nodes && workflow.edges) {
    return executeBPM(workflow, row, user)
  }

  // =========================
  // V25/V26规则模式
  // =========================
  return executeRuleMode(workflow, action, row, user)
}

// ======================================================
// BPM执行器（V27核心）
// ======================================================

function executeBPM(workflow, row, user) {
  const stateField = workflow.statusField || 'status'
  const currentState = row[stateField]

  const node = findNode(workflow, currentState)
  if (!node) return row

  const edges = findEdges(workflow, node.id)

  const nextEdge = edges.find((edge) => checkCondition(edge.condition, row))

  if (!nextEdge) {
    console.warn('[BPM] no valid edge')
    return row
  }

  const nextNode = findNodeById(workflow, nextEdge.to)
  if (!nextNode) return row

  const fromState = currentState
  const toState = nextNode.id

  // 状态更新
  row[stateField] = toState

  // timer控制
  stopNodeTimer(row.id)

  if (nextNode?.sla) {
    startNodeTimer(row.id, nextNode)
  }

  // audit
  writeAuditLog({
    orderId: row.id,
    action: 'bpm_transition',
    from: fromState,
    to: toState,
    user: user?.id || 'system',
    role: user?.role || 'system',
    time: new Date().toISOString(),
  })

  console.log('[BPM]', fromState, '→', toState)

  return row
}

// ======================================================
// 规则模式（V25保留）
// ======================================================

function executeRuleMode(workflow, action, row, user) {
  const stateField = workflow.statusField || 'status'
  const currentState = row[stateField]

  const node = findNode(workflow, currentState)
  if (!node) return row

  const act = (node.actions || []).find((a) => a.action === action)
  if (!act) return row

  if (!checkCondition(act, row, user)) return row

  return executeAction(act, row, workflow, node, user)
}

// ======================================================
// 节点查找
// ======================================================

function findNode(workflow, state) {
  return (workflow.nodes || []).find((n) => n.id === state || n.state === state)
}

function findNodeById(workflow, id) {
  return (workflow.nodes || []).find((n) => n.id === id)
}

function findEdges(workflow, fromId) {
  return (workflow.edges || []).filter((e) => e.from === fromId)
}

// ======================================================
// 条件引擎
// ======================================================

function checkCondition(condition, row) {
  if (!condition) return true

  const val = row[condition.field]

  switch (condition.op) {
    case '>':
      return val > condition.value
    case '<':
      return val < condition.value
    case '>=':
      return val >= condition.value
    case '<=':
      return val <= condition.value
    case '==':
      return val == condition.value
    case '!=':
      return val != condition.value
    default:
      return true
  }
}

// ======================================================
// 规则执行（V25）
// ======================================================

function executeAction(action, row, workflow, node, user = {}) {
  const field = workflow.statusField || 'status'
  const fromState = row[field]
  let toState = fromState

  if (action.type === 'state') {
    toState = action.target
    row[field] = toState

    stopNodeTimer(row.id)

    const nextNode = findNode(workflow, toState)
    if (nextNode?.sla) {
      startNodeTimer(row.id, nextNode)
    }
  }

  if (action.type === 'api') {
    console.log('[workflow api]', action.api)
  }

  if (action.type === 'log') {
    console.log('[workflow log]', action.message)
  }

  writeAuditLog({
    orderId: row.id,
    action: action.action,
    from: fromState,
    to: toState,
    user: user.id || 'anonymous',
    role: user.role || 'unknown',
    time: new Date().toISOString(),
  })

  return row
}
