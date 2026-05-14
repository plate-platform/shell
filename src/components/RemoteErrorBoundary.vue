<template>
  <slot v-if="!error" />
  <div v-else class="p-4 text-sm text-yellow-700 bg-yellow-50 rounded border border-yellow-200">
    MFE unavailable: {{ name }}
  </div>
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const props = defineProps<{ name: string }>()
const error = ref(false)

onErrorCaptured(() => {
  error.value = true
  console.warn(`[RemoteErrorBoundary] Failed to load remote: ${props.name}`)
  return false
})
</script>
