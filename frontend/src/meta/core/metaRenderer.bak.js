import { h, ref, onMounted } from 'vue'
import request from '@/api/request'
import { ElTable, ElTableColumn, ElButton } from 'element-plus'

export function createListPage(schema, router) {
  return {
    setup() {
      const tableData = ref([])
      const loading = ref(true)
      const error = ref(null)

      // ======================
      // 字段兜底（关键修复）
      // ======================
      const normalizeField = (row, field) => {
        return (
          row?.[field] ?? row?.[field?.replace('_status', '')] ?? row?.status ?? row?.state ?? '-'
        )
      }

      const loadData = async () => {
        try {
          const res = await request({
            url: schema.api?.list || schema.listPage?.api,
            method: 'get',
          })

          tableData.value = res.data?.data || res.data || []
        } catch (e) {
          error.value = e
          console.error('[MetaPage ERROR]', e)
        } finally {
          loading.value = false
        }
      }

      onMounted(() => {
        loadData()
      })

      const handleAction = (action, row) => {
        if (action.name === 'detail') {
          router.push(action.route.replace('{id}', row.id))
        }
      }

      return () => {
        const columns = schema.listPage?.columns || []
        const actions = schema.listPage?.actions || []

        return h('div', {}, [
          h(
            ElTable,
            {
              data: tableData.value,
              style: 'width: 100%',
              loading: loading.value,

              onRowClick: (row) => {
                const detailPath =
                  schema.api?.detail?.replace('{id}', row.id) ||
                  schema.detailPage?.api?.replace('{id}', row.id) ||
                  `/purchase/order/${row.id}`

                router.push(detailPath)
              },
            },
            {
              default: () => [
                // ======================
                // 动态列（已修复）
                // ======================
                ...columns.map((col, index) =>
                  h(
                    ElTableColumn,
                    {
                      key: index,
                      prop: col.field,
                      label: col.label,
                      width: col.width || 140,
                    },
                    {
                      default: ({ row }) => h('span', {}, normalizeField(row, col.field)),
                    }
                  )
                ),

                // ======================
                // 操作列（已修复）
                // ======================
                h(
                  ElTableColumn,
                  {
                    label: '操作',
                    width: 160,
                    fixed: 'right',
                  },
                  {
                    default: ({ row }) =>
                      h(
                        'div',
                        {},
                        actions.map((action) =>
                          h(
                            ElButton,
                            {
                              size: 'small',
                              type: action.type || 'primary',
                              onClick: () => handleAction(action, row),
                            },
                            () => action.label
                          )
                        )
                      ),
                  }
                ),
              ],
            }
          ),
        ])
      }
    },
  }
}
