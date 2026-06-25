import { createRouter, createWebHistory } from 'vue-router'

import MetaPage from '@/platform/MetaPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/purchase/order',
  },

  {
    path: '/purchase/order',
    name: 'purchaseOrder',
    component: MetaPage,
  },

  {
    path: '/purchase/order/:id',
    name: 'purchaseOrderDetail',
    component: () => import('../platform/MetaDetailPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
