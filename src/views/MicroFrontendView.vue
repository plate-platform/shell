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
      ref="mfeIframe"
      :src="mfeUrl"
      style="width: 100%; height: 100%; border: none; display: block; position: absolute; top: 0; left: 0;"
      :title="`${mfeName} micro frontend`"
      @load="onIframeLoad"
    ></iframe>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  mfeName: {
    type: String,
    required: true
  }
})

const error = ref(null)
const mfeIframe = ref(null)
const { isAuthenticated } = useAuth()

// Send token to iframe when it loads
function onIframeLoad() {
  const token = window.__PLATE_AUTH_TOKEN__ || localStorage.getItem('plate_auth_token')
  
  console.log(`[MFE: ${props.mfeName}] Iframe loaded, sending token via postMessage`)
  
  if (token && mfeIframe.value?.contentWindow) {
    // Send token to iframe
    mfeIframe.value.contentWindow.postMessage({
      type: 'plate:auth:token',
      token: token
    }, mfeUrls[props.mfeName])
    
    console.log(`[MFE: ${props.mfeName}] Token sent to iframe`)
  } else {
    console.warn(`[MFE: ${props.mfeName}] No token available to send to iframe`)
  }
}

// Ensure token is available in window for MFEs
onMounted(() => {
  // Check and log token availability
  const hasToken = !!window.__PLATE_AUTH_TOKEN__
  const hasStorageToken = !!localStorage.getItem('plate_auth_token')
  
  console.log(`[MFE: ${props.mfeName}] Token check:`, {
    hasGlobalToken: hasToken,
    hasStorageToken: hasStorageToken,
    isAuthenticated: isAuthenticated.value
  })
  
  // Listen for token changes in the shell and forward to iframe
  const handleTokenChange = (event) => {
    if (event.detail?.token && mfeIframe.value?.contentWindow) {
      console.log(`[MFE: ${props.mfeName}] Token changed, forwarding to iframe`)
      mfeIframe.value.contentWindow.postMessage({
        type: 'plate:auth:token',
        token: event.detail.token
      }, mfeUrls[props.mfeName])
    }
  }
  
  window.addEventListener('plate:auth:token-changed', handleTokenChange)
  
  // Cleanup on unmount
  return () => {
    window.removeEventListener('plate:auth:token-changed', handleTokenChange)
  }
})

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
