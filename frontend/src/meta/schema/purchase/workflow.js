export const PurchaseWorkflow = {
  states: [
    'draft', // 草案
    'submitted', // 提报
    'reviewed', // 审核
    'rechecked', // 复核
    'approved', // 审批

    'received', // 收货
    'inspection', // 检验
    'stock_in', // 入库

    'closed', // 结案（结算完成）
    'stopped', // 关闭（异常停止）
    'restarted', // 重启
  ],

  transitions: {
    draft: ['submitted'],
    submitted: ['reviewed'],
    reviewed: ['rechecked'],
    rechecked: ['approved'],
    approved: ['received'],

    received: ['inspection'],
    inspection: ['stock_in'],
    stock_in: ['closed'],

    closed: [],
    stopped: ['restarted'],
    restarted: ['submitted'],
  },
}
