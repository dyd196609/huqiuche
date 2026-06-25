<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { createListPage } from '@/meta/core/pageRenderer'
import { normalizeSchema } from '../meta/core/schemaNormalizer'

const props = defineProps({
  schema: {
    type: Object,
    default: () => ({}),
  },
})

const router = useRouter()

/**
 * 🔥 schema 统一归一化（关键修复）
 */
const normalizedSchema = computed(() => {
  const s = props.schema || {}

  return {
    module: s.module || '',
    api: s.api || {},
    listPage: {
      columns: s.listPage?.columns || s.columns || [],

      actions: s.listPage?.actions || s.actions || [],
    },
  }
})

/**
 * 🔥创建页面组件
 */
const schema = computed(() => {
  return normalizeSchema(props.schema || {})
})
</script>

<template>
  <component :is="Page" />
</template>
