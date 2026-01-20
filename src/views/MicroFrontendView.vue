<template>
  <div class="page-container">
    <div v-if="loading" class="flex items-center justify-center h-64">
      <div class="text-center">
        <div class="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <ArrowPathIcon class="w-8 h-8 text-primary-600 dark:text-primary-400 animate-spin" />
        </div>
        <p class="text-gray-600 dark:text-gray-400">Loading {{ mfeName }}...</p>
      </div>
    </div>

    <div v-else-if="error" class="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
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

    <div v-else ref="mfeContainer"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  mfeName: {
    type: String,
    required: true
  }
})

const route = useRoute()
const loading = ref(true)
const error = ref(null)
const mfeContainer = ref(null)

async function loadMicroFrontend() {
  loading.value = true
  error.value = null

  try {
    const mfeMap = {
      origin: 'originMfe',
      workloads: 'workloadsMfe',
      flows: 'flowsMfe',
      assure: 'assureMfe',
      plateai: 'plateaiMfe'
    }

    const moduleName = mfeMap[props.mfeName]
    if (!moduleName) {
      throw new Error(`Unknown micro frontend: ${props.mfeName}`)
    }

    // Dynamic import of the micro frontend
    const module = await import(/* @vite-ignore */ moduleName + '/App')
    
    // Mount the micro frontend
    if (module.default && mfeContainer.value) {
      // This is a placeholder - actual mounting will depend on MFE implementation
      console.log(`Loaded ${props.mfeName} micro frontend`, module)
    }

    loading.value = false
  } catch (err) {
    console.error(`Failed to load ${props.mfeName}:`, err)
    error.value = `Unable to connect to ${props.mfeName} service. Please ensure the service is running.`
    loading.value = false
  }
}

function retry() {
  loadMicroFrontend()
}

onMounted(() => {
  loadMicroFrontend()
})

watch(() => route.path, () => {
  // Re-render on route changes within the MFE
  console.log('Route changed:', route.path)
})
</script>
