# PCE-ERP 依赖地图 V3（统一架构版）

---

# 1. 系统入口

router/index.js
↓
/purchase/order
↓
MetaPage.vue

---

# 2. 页面控制层

MetaPage.vue
↓
normalizeSchema(schema)
↓
createListPage(schema, router)
↓
pageRenderer.js

---

# 3. Schema统一结构（唯一标准）

schema = {
meta: {},
api: {
list: "",
detail: ""
},
ui: {
list: {
columns: [],
actions: []
},
detail: {
fields: []
},
form: {
fields: []
}
}
}

---

# 4. UI渲染层

pageRenderer.js
↓
renderTableColumns(schema.ui.list.columns)
renderActions(schema.ui.list.actions)
↓
ElTable / ElButton

---

# 5. 数据层

schema.api.list
↓
request.js
↓
/api/purchase/orders/

---

# 6. 编译层

MetaEngine.js
↓
补全 schema 默认值
↓
不再生成 UI结构

---

# 7. 后端

Django REST Framework
↓
PurchaseOrderViewSet
