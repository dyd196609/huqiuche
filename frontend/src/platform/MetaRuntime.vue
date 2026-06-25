<script setup>
import { createListPage } from '@/meta/core/pageRenderer'
import { useRouter } from 'vue-router'

const props = defineProps({
  schema: Object,
})

const router = useRouter()

const Page = createListPage(props.schema, router)
</script>

<template>
  <component :is="Page" />
</template>
