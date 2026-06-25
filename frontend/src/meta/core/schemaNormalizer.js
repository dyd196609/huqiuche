export function normalizeSchema(schema = {}) {
  return {
    meta: schema.meta || {},

    api: {
      list: schema.api?.list || '',
      detail: schema.api?.detail || '',
    },

    ui: {
      list: {
        columns: schema.ui?.list?.columns || schema.listPage?.columns || schema.columns || [],

        actions: schema.ui?.list?.actions || schema.listPage?.actions || schema.actions || [],
      },

      detail: {
        fields: schema.ui?.detail?.fields || [],
      },

      form: {
        fields: schema.ui?.form?.fields || [],
      },
    },

    workflow: schema.workflow || {},
  }
}
