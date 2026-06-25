export default {
  module: 'purchase_order',

  // ✅ 统一 API（只保留一套）
  api: {
    list: '/api/purchase/orders/',
    detail: '/api/purchase/orders/{id}/',
  },

  // =====================
  // 列表页
  // =====================
  listPage: {
    fields: [
      {
        field: '__index__',
        label: '序号',
        type: 'index',
        table: true,
        width: 60,
      },
      { field: 'order_no', label: '采购订单号', table: true },
      { field: 'supplier', label: '供应商', table: true },
      { field: 'apply_dept', label: '申购部门', table: true },
      { field: 'request_dept', label: '需求部门', table: true },
      { field: 'buyer', label: '采购员', table: true },
      { field: 'amount', label: '采购订单金额', table: true },
      { field: 'plan_date', label: '计划到货日期', table: true },
      { field: 'actual_date', label: '实际到货日期', table: true },
      { field: 'actual_amount', label: '实际到货金额', table: true },
      { field: 'urgency', label: '交期紧急程度', table: true },
      { field: 'flow_status', label: '流程状态', table: true },
      { field: 'progress_status', label: '进度状态', table: true },
    ],

    // ✅ 关键修复：生成 columns（否则表格为空）
    columns: [
      { field: '__index__', label: '序号', width: 60 },

      { field: 'order_no', label: '采购订单号' },
      { field: 'supplier', label: '供应商' },
      { field: 'apply_dept', label: '申购部门' },
      { field: 'request_dept', label: '需求部门' },
      { field: 'buyer', label: '采购员' },
      { field: 'amount', label: '采购订单金额' },
      { field: 'plan_date', label: '计划到货日期' },
      { field: 'actual_date', label: '实际到货日期' },
      { field: 'actual_amount', label: '实际到货金额' },
      { field: 'urgency', label: '交期紧急程度' },
      { field: 'flow_status', label: '流程状态' },
      { field: 'progress_status', label: '进度状态' },
    ],

    actions: [
      { action: 'detail', label: '查看', type: 'primary' },
      { action: 'edit', label: '编辑', type: 'warning' },
      { action: 'delete', label: '删除', type: 'danger' },
    ],
  },

  // =====================
  // 详情页（完整恢复）
  // =====================
  detailPage: {
    fields: [
      { field: 'order_no', label: '采购订单号' },
      { field: 'supplier', label: '供应商' },
      { field: 'apply_dept', label: '申购部门' },
      { field: 'request_dept', label: '需求部门' },
      { field: 'buyer', label: '采购员' },

      { field: 'amount', label: '采购订单金额' },

      { field: 'plan_date', label: '计划到货日期' },
      { field: 'actual_date', label: '实际到货日期' },

      { field: 'plan_price', label: '计划价格' },
      { field: 'actual_price', label: '实际价格' },

      { field: 'flow_status', label: '流程状态' },
      { field: 'progress_status', label: '进度状态' },

      { field: 'urgency', label: '交期紧急程度' },
    ],
  },
}
