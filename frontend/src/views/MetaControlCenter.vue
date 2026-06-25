<template>
  <div>
    <h2>Meta Runtime 控制台 V16</h2>

    <div v-for="i in dashboard.instances" :key="i.id">
      <p>ERP: {{ i.id }}</p>
      <p>状态: {{ i.status }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getControlDashboard } from '@/platform/runtime/metaControlCenter'

const dashboard = ref(getControlDashboard())

import { onEvent } from '@/platform/core/metaEventBus'

onEvent('BPM_CHANGE', (data) => {
  console.log('流程变化:', data)
})
</script>
