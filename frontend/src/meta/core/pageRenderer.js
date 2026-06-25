import { defineComponent, h, ref, onMounted } from 'vue'
import request from '@/api/request'
import { ElTable, ElTableColumn, ElButton } from 'element-plus'

const STATUS_MAP = {
  not_started: '未开始',
  arriving: '到货中',
  arrived: '已到货',
  inspected: '已检验',
  warehoused: '已入库',
}

/**
 * 动作处理
 */
function handleAction(action, row, router) {
  switch (action) {
    case 'detail':
    case 'view':
      router.push(`/purchase/order/${row.id}`)
      break

    case 'edit':
      router.push(`/purchase/order/edit/${row.id}`)
      break

    case 'delete':
      console.log('[V28] delete:', row)
      break

    default:
      console.warn('[V28] unknown action:', action, row)
  }
}

/**
 * 渲染操作按钮
 */
function renderActions(schema, router, row) {
  const actions = schema?.ui?.list?.actions || []

  if (!Array.isArray(actions) || actions.length === 0) {
    return []
  }

  return actions.map((a) =>
    h(
      ElButton,
      {
        size: 'small',
        type: a.type || 'primary',
        style: 'margin-left:6px',
        onClick: (event) => {
          event.stopPropagation()
          handleAction(a.action || a.name, row, router)
        },
      },
      {
        default: () => a.label || a.name || '操作',
      }
    )
  )
}

/**
 * 渲染表格列
 */
function renderTableColumns(schema, router) {
  const columns = schema?.ui?.list?.columns || []

  const cols = columns.map((col) => {
    const prop = col.prop || col.field || ''

    if (col.type === 'index' || prop === '__index__') {
      return h(ElTableColumn, {
        label: col.label || '序号',
        type: 'index',
        width: col.width || 70,
      })
    }

    return h(ElTableColumn, {
      label: col.label || '',
      prop,
      width: col.width || 140,
      formatter: (row) => {
        const val = row[prop]
        return STATUS_MAP[val] || val
      },
    })
  })

  if (!cols.length) {
    console.warn('[V28] listPage.columns is empty:', schema)
  }

  cols.push(
    h(ElTableColumn, {
      label: '操作',
      width: 200,
      fixed: 'right',
      slots: {
        default: ({ row }) => h('div', renderActions(schema, router, row)),
      },
    })
  )

  return cols
}

/**
 * V28 列表页统一入口
 *
 * 注意：
 * 这里必须返回 Vue 组件。
 * MetaPage.vue 使用 <component :is="page" /> 渲染它。
 */
export function createListPage(schema = {}, router) {
  return defineComponent({
    name: 'MetaListPage',

    setup() {
      const tableData = ref([])
      const loading = ref(false)

      const load = async () => {
        try {
          loading.value = true

          const listUrl = schema?.api?.list

          if (!listUrl) {
            console.error('[V3][SCHEMA BROKEN] api.list missing, attempting auto-heal...', schema)

            // 🧠 自动降级：尝试从旧结构恢复
            const fallback =
              schema?.listPage?.api?.list || schema?.api?.url || '/api/purchase/orders'

            if (fallback) {
              console.warn('[V3][AUTO-HEAL] using fallback api:', fallback)
              schema.api = schema.api || {}
              schema.api.list = fallback
            } else {
              tableData.value = []
              return
            }
          }

          const res = await request({
            url: listUrl,
            method: 'get',
          })

          const data = res?.data

          if (Array.isArray(data)) {
            tableData.value = data
          } else if (Array.isArray(data?.results)) {
            tableData.value = data.results
          } else if (Array.isArray(data?.data)) {
            tableData.value = data.data
          } else {
            console.warn('[V28] unknown list response:', data)
            tableData.value = []
          }
        } catch (e) {
          console.error('[MetaListPage ERROR]', e)
          tableData.value = []
        } finally {
          loading.value = false
        }
      }

      onMounted(load)

      return () =>
        h('div', { style: 'width:100%' }, [
          h(
            ElTable,
            {
              data: tableData.value,
              style: 'width:100%',
              loading: loading.value,
              border: true,
              onRowClick: (row) => {
                if (!row?.id) return
                router.push(`/purchase/order/${row.id}`)
              },
            },
            {
              default: () => renderTableColumns(schema, router),
            }
          ),
        ])
    },
  })
}
