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
const { isAuthenticated, isAuthEnabled } = useAuth()

// Send token, permissions, and theme to iframe when it loads
function onIframeLoad() {
  const token = window.__PLATE_AUTH_TOKEN__ || localStorage.getItem('plate_auth_token')
  const permissions = window.__PLATE_USER_PERMISSIONS__
  const isDark = document.documentElement.classList.contains('dark')
  
  console.log(`[MFE: ${props.mfeName}] Iframe loaded, sending token, permissions, and theme via postMessage`)
  
  if (mfeIframe.value?.contentWindow) {
    // Send token to iframe
    if (token) {
      mfeIframe.value.contentWindow.postMessage({
        type: 'plate:auth:token',
        token: token
      }, getMfeTargetOrigin(mfeUrls[props.mfeName]))
      console.log(`[MFE: ${props.mfeName}] Token sent to iframe`)
    } else {
      if (isAuthEnabled.value) {
        console.warn(`[MFE: ${props.mfeName}] No token available to send to iframe`)
      } else {
        console.log(`[MFE: ${props.mfeName}] Auth disabled, token broadcast skipped`)
      }
    }

    // Send permissions to iframe
    if (permissions) {
      mfeIframe.value.contentWindow.postMessage({
        type: 'plate:permissions:changed',
        permissions: permissions
      }, getMfeTargetOrigin(mfeUrls[props.mfeName]))
      console.log(`[MFE: ${props.mfeName}] Permissions sent to iframe:`, permissions)
    } else {
      if (isAuthEnabled.value) {
        console.warn(`[MFE: ${props.mfeName}] No permissions available to send to iframe`)
      } else {
        console.log(`[MFE: ${props.mfeName}] Auth disabled, permissions broadcast skipped`)
      }
    }

    // Send theme to iframe
    mfeIframe.value.contentWindow.postMessage({
      type: 'plate:theme:changed',
      theme: isDark ? 'dark' : 'light'
    }, getMfeTargetOrigin(mfeUrls[props.mfeName]))
    console.log(`[MFE: ${props.mfeName}] Theme sent to iframe:`, isDark ? 'dark' : 'light')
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
      }, getMfeTargetOrigin(mfeUrls[props.mfeName]))
    }
  }
  
  // Listen for permission changes in the shell and forward to iframe
  const handlePermissionsChange = (event) => {
    if (event.detail && mfeIframe.value?.contentWindow) {
      console.log(`[MFE: ${props.mfeName}] Permissions changed, forwarding to iframe:`, event.detail)
      mfeIframe.value.contentWindow.postMessage({
        type: 'plate:permissions:changed',
        permissions: event.detail
      }, getMfeTargetOrigin(mfeUrls[props.mfeName]))
    }
  }
  
  // Listen for theme changes and forward to iframe
  const themeObserver = new MutationObserver(() => {
    const isDark = document.documentElement.classList.contains('dark')
    if (mfeIframe.value?.contentWindow) {
      console.log(`[MFE: ${props.mfeName}] Theme changed, forwarding to iframe:`, isDark ? 'dark' : 'light')
      mfeIframe.value.contentWindow.postMessage({
        type: 'plate:theme:changed',
        theme: isDark ? 'dark' : 'light'
      }, getMfeTargetOrigin(mfeUrls[props.mfeName]))
    }
  })
  
  // Listen for route changes from MFE and update browser URL
  const handleMfeRouteChange = (event) => {
    if (event.data?.type === 'plate:mfe:route-change' && event.data?.mfe === props.mfeName) {
      const newPath = event.data.path
      console.log(`[Shell] MFE ${props.mfeName} route changed to:`, newPath)
      
      // Update shell router without triggering iframe reload
      if (window.location.pathname !== newPath) {
        window.history.pushState({}, '', newPath)
      }
    }
  }
  
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })
  
  window.addEventListener('plate:auth:token-changed', handleTokenChange)
  window.addEventListener('plate:permissions:changed', handlePermissionsChange)
  window.addEventListener('message', handleMfeRouteChange)
  
  // Cleanup on unmount
  return () => {
    window.removeEventListener('plate:auth:token-changed', handleTokenChange)
    window.removeEventListener('plate:permissions:changed', handlePermissionsChange)
    window.removeEventListener('message', handleMfeRouteChange)
    themeObserver.disconnect()
  }
})

const _cfg = window.__PLATE_CONFIG__ || {}
const mfeUrls = {
  origin: _cfg.ORIGIN_MFE_URL || 'http://localhost:3001',
  workloads: _cfg.WORKLOADS_MFE_URL || 'http://localhost:3002',
  assure: _cfg.ASSURE_MFE_URL || 'http://localhost:3003',
  flows: _cfg.FLOWS_MFE_URL || 'http://localhost:3004',
  plateai: _cfg.PLATEAI_MFE_URL || 'http://localhost:3005',
  chat: _cfg.CHAT_MFE_URL || 'http://localhost:3006'
}

// postMessage requires an absolute origin (or '*'), not a relative path.
// If the URL is absolute, extract its origin; otherwise fall back to same origin.
function getMfeTargetOrigin(url) {
  if (!url) return window.location.origin
  try {
    return new URL(url).origin
  } catch {
    return window.location.origin
  }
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
