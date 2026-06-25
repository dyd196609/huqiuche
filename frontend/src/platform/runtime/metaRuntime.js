import { computed } from 'vue'

/**
 * 🚀 V27 Runtime Core（稳定版）
 * 唯一 Meta 解释器
 */
export function useMetaRuntime(meta) {
  const safeMeta = computed(() => meta || {})

  // ======================
  // Fields（唯一来源）
  // ======================
  const fields = computed(() => {
    const m = safeMeta.value

    const raw = m.fields || []

    if (!Array.isArray(raw)) return []

    return raw.filter((f) => f && (f.prop || f.code || f.label))
  })

  // ======================
  // Actions
  // ======================
  const actions = computed(() => {
    const m = safeMeta.value
    return Array.isArray(m.actions) ? m.actions : []
  })

  // ======================
  // Table
  // ======================
  const table = computed(() => {
    const m = safeMeta.value
    return m.table || {}
  })

  // ======================
  // Workflow
  // ======================
  const workflow = computed(() => {
    const m = safeMeta.value
    return m.workflow || {}
  })

  // ======================
  // State
  // ======================
  const state = computed(() => {
    return safeMeta.value.state || 'draft'
  })

  // ======================
  // Visible Actions
  // ======================
  const visibleActions = computed(() => {
    const wf = workflow.value
    const st = state.value

    return wf?.states?.[st]?.actions || actions.value
  })

  return {
    fields,
    actions,
    table,
    workflow,
    state,
    visibleActions,
  }
}
