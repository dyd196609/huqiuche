// ===============================
// Action Engine（企业级执行系统）
// ===============================

// 模拟权限（后面会接后端）
const userPermissions = ['purchase:view', 'purchase:edit']

export const canExecute = (action) => {
  if (!action.permission) return true
  return userPermissions.includes(action.permission)
}

export const executeAction = async (action, row, ctx) => {
  if (!canExecute(action)) {
    alert('没有权限执行该操作')
    return
  }

  switch (action.action) {
    case 'view':
      console.log('打开详情弹窗', row)
      ctx.openDialog(row)
      break

    case 'edit':
      console.log('进入编辑模式', row)
      ctx.openDialog(row)
      break

    case 'close':
      if (action.confirm) {
        const ok = confirm('确定关闭该订单吗？')
        if (!ok) return
      }

      console.log('调用关闭API', row)

      await fetch(`/api/purchase/orders/${row.id}/close`, {
        method: 'POST',
      })

      ctx.reload()
      break

    default:
      console.warn('未知action:', action.action)
  }
}
