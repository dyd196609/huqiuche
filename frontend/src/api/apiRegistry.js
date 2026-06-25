export const apiRegistry = {
  purchase_order_list: () => {
    return request({
      url: '/api/purchase/orders/', // 如果没有 → 后端再补
      method: 'get',
    })
  },

  purchase_order_detail: (id) => {
    return request({
      url: `/api/purchase/orders/${id}/`,
      method: 'get',
    })
  },
}
