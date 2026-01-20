<template>
  <div class="w-full h-full">
    <div v-if="loading" class="flex items-center justify-center h-64">
      <div class="text-center">
        <div class="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
          <ArrowPathIcon class="w-8 h-8 text-primary-600 dark:text-primary-400 animate-spin" />
        </div>
        <p class="text-gray-600 dark:text-gray-400">Loading {{ mfeName }}...</p>
      </div>
    </div>

    <div v-else-if="error" class="card bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 m-6">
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

    <div v-else ref="mfeContainer" class="w-full h-full"></div>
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
    // For now, just show a placeholder message
    // Module Federation in dev mode requires additional setup
    console.log(`Loading ${props.mfeName} micro frontend...`)
    
    // Create a simple iframe to load the MFE
    if (mfeContainer.value) {
      const mfeUrls = {
        origin: 'http://localhost:3001',
        workloads: 'http://localhost:3002',
        flows: 'http://localhost:3004',
        assure: 'http://localhost:3003',
        plateai: 'http://localhost:3005'
      }

      const url = mfeUrls[props.mfeName]
      if (!url) {
        throw new Error(`Unknown micro frontend: ${props.mfeName}`)
      }

      // Create iframe to embed the MFE
      const iframe = document.createElement('iframe')
      iframe.src = url
      iframe.style.width = '100%'
      iframe.style.height = '100vh'
      iframe.style.border = 'none'
      iframe.style.display = 'block'
      
      mfeContainer.value.innerHTML = ''
      mfeContainer.value.appendChild(iframe)
    }

    loading.value = false
  } catch (err) {
    console.error(`Failed to load ${props.mfeName}:`, err)
    error.value = `Unable to connect to ${props.mfeName} service. Please ensure the service is running on its designated port.`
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
