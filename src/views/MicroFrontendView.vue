<template>
  <div style="width: 100%; height: 100%; position: relative; overflow: hidden;">
    <div v-if="error" class="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 m-6">
      <div class="flex items-start gap-4">
        <ExclamationTriangleIcon class="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
        <div>
          <h3 class="text-lg font-semibold text-red-900 dark:text-red-100 mb-2">
            Failed to load {{ mfeName }}
          </h3>
          <p class="text-sm text-red-700 dark:text-red-300 mb-4">
            {{ error }}
          </p>
          <button @click="retry" class="btn btn-secondary text-sm">
            Try Again
          </button>
        </div>
      </div>
    </div>

    <iframe
      v-else
      :src="mfeUrl"
      style="width: 100%; height: 100%; border: none; display: block; position: absolute; top: 0; left: 0;"
      :title="`${mfeName} micro frontend`"
    ></iframe>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  mfeName: {
    type: String,
    required: true
  }
})

const error = ref(null)

const mfeUrls = {
  origin: 'http://localhost:3001',
  workloads: 'http://localhost:3002',
  flows: 'http://localhost:3004',
  assure: 'http://localhost:3003',
  plateai: 'http://localhost:3005'
}

const mfeUrl = computed(() => {
  const url = mfeUrls[props.mfeName]
  if (!url) {
    error.value = `Unknown micro frontend: ${props.mfeName}`
    return ''
  }
  console.log(`Loading ${props.mfeName} micro frontend from ${url}`)
  return url
})

function retry() {
  error.value = null
}
</script>
