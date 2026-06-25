export default {
  fields: [
    { prop: 'code', label: '采购单号', type: 'input' },
    { prop: 'supplier', label: '供应商', type: 'input' },
    { prop: 'buyer', label: '采购员', type: 'input' },
    { prop: 'date', label: '日期', type: 'date' },
  ],

  table: {
    columns: [
      { prop: 'po_no', label: '采购单号' },
      { prop: 'supplier_name', label: '供应商' },
      { prop: 'buyer_name', label: '采购员' },
      { prop: 'created_at', label: '日期' },
    ],
  },

  actions: ['新增', '查看', '编辑', '提交', '通过', '拒绝', '关闭'],

  workflow: {
    states: {
      draft: {
        label: '草稿',
        actions: ['新增', '提交'],
      },

      submitted: {
        label: '已提交',
        actions: ['通过', '拒绝'],
      },

      approved: {
        label: '已通过',
        actions: [],
      },

      rejected: {
        label: '已拒绝',
        actions: ['提交'],
      },
    },

    transitions: {
      提交: { from: ['draft', 'rejected'], to: 'submitted' },
      通过: { from: ['submitted'], to: 'approved' },
      拒绝: { from: ['submitted'], to: 'rejected' },
    },
  },

  api: {
    list: '/api/purchase/orders/',
  },
}
