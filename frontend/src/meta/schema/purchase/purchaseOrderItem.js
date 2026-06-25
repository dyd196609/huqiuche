export const PurchaseOrderItemSchema = {
  module: 'purchase_order_item',

  list: {
    columns: [
      { field: 'seq', label: '序号' },
      { field: 'po_no', label: '订单号', filter: 'like' },

      { field: 'material_code', label: '物料编码', filter: 'like' },
      { field: 'material_name', label: '物料名称', filter: 'like' },
      { field: 'spec', label: '规格型号' },

      { field: 'plan_qty', label: '计划数量' },
      { field: 'plan_price', label: '计划单价' },
      { field: 'plan_amount', label: '计划金额' },

      { field: 'actual_qty', label: '实际交货数量' },
      { field: 'actual_price', label: '实际交货单价' },
      { field: 'actual_amount', label: '实际交货金额' },

      { field: 'actual_date', label: '实际到货日期', filter: 'date' },
      { field: 'expected_date', label: '期望到货日期', filter: 'date' },
    ],
  },
}
