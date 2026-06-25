import { getAuditLogs } from './auditEngine'
import { runWorkflow } from '@/meta/runtime/workflowEngine'

// =============================
// V26 Timer Engine（超时检测）
// =============================

const timers = new Map()

/**
 * 启动节点计时
 */
export function startNodeTimer(orderId, node) {
  if (!node?.sla) return

  const startTime = Date.now()

  const timer = setTimeout(() => {
    console.warn('[TIMER] node timeout:', orderId)

    triggerEscalation(orderId, node)
  }, node.sla * 1000)

  timers.set(orderId, timer)
}

/**
 * 停止计时（节点完成时）
 */
export function stopNodeTimer(orderId) {
  const timer = timers.get(orderId)
  if (timer) {
    clearTimeout(timer)
    timers.delete(orderId)
  }
}

/**
 * 超时升级
 */
function triggerEscalation(orderId, node) {
  console.warn('[ESCALATION] triggered for:', orderId)

  // 模拟升级动作（后续可接后端）
  runWorkflow({
    action: 'escalate',
    row: { id: orderId, status: 'pending' },
    meta: {
      workflow: {
        statusField: 'status',
      },
    },
    user: {
      role: 'system',
    },
  })
}
