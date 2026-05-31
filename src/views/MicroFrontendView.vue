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
import { useRoute } from 'vue-router'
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
const route = useRoute()
const { isAuthenticated, isAuthEnabled } = useAuth()

// Send token, permissions, and theme to iframe when it loads
function onIframeLoad() {
  // When the target dev server is not running, Chrome/Safari loads an error page
  // (chrome-error://chromewebdata/ or about:neterror). That page has origin `null`,
  // so postMessage with a specific target origin throws. Detect it here by trying to
  // read contentDocument — for a cross-origin MFE that loaded successfully this always
  // throws a SecurityError, but for same-origin error pages it succeeds (or returns null).
  try {
    const doc = mfeIframe.value?.contentDocument
    const url = doc?.URL || ''
    if (url.startsWith('chrome-error:') || url.startsWith('about:neterror') || url === 'about:blank') {
      error.value = `Could not connect to ${props.mfeName} at ${mfeUrls[props.mfeName]}. Is the dev server running?`
      return
    }
    // If we read contentDocument without throwing and it looks like an error page, bail.
    // (Shouldn't reach here for a live cross-origin MFE — that always throws below.)
  } catch {
    // SecurityError — the MFE loaded cross-origin successfully. Proceed normally.
  }

  const token = window.__PLATE_AUTH_TOKEN__ || localStorage.getItem('plate_auth_token')
  const permissions = window.__PLATE_USER_PERMISSIONS__
  const isDark = document.documentElement.classList.contains('dark')
  const targetOrigin = getMfeTargetOrigin(mfeUrls[props.mfeName])

  console.log(`[MFE: ${props.mfeName}] Iframe loaded, sending token, permissions, and theme via postMessage`)

  if (mfeIframe.value?.contentWindow) {
    // Send token to iframe
    if (token) {
      try {
        mfeIframe.value.contentWindow.postMessage({ type: 'plate:auth:token', token }, targetOrigin)
        console.log(`[MFE: ${props.mfeName}] Token sent to iframe`)
      } catch (e) {
        console.warn(`[MFE: ${props.mfeName}] postMessage (token) failed:`, e.message)
      }
    } else {
      if (isAuthEnabled.value) {
        console.warn(`[MFE: ${props.mfeName}] No token available to send to iframe`)
      } else {
        console.log(`[MFE: ${props.mfeName}] Auth disabled, token broadcast skipped`)
      }
    }

    // Send permissions to iframe
    if (permissions) {
      try {
        mfeIframe.value.contentWindow.postMessage({ type: 'plate:permissions:changed', permissions }, targetOrigin)
        console.log(`[MFE: ${props.mfeName}] Permissions sent to iframe:`, permissions)
      } catch (e) {
        console.warn(`[MFE: ${props.mfeName}] postMessage (permissions) failed:`, e.message)
      }
    } else {
      if (isAuthEnabled.value) {
        console.warn(`[MFE: ${props.mfeName}] No permissions available to send to iframe`)
      } else {
        console.log(`[MFE: ${props.mfeName}] Auth disabled, permissions broadcast skipped`)
      }
    }

    // Send theme to iframe
    try {
      mfeIframe.value.contentWindow.postMessage({ type: 'plate:theme:changed', theme: isDark ? 'dark' : 'light' }, targetOrigin)
      console.log(`[MFE: ${props.mfeName}] Theme sent to iframe:`, isDark ? 'dark' : 'light')
    } catch (e) {
      console.warn(`[MFE: ${props.mfeName}] postMessage (theme) failed:`, e.message)
    }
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
  
  // Safe postMessage helper — swallows the DOMException thrown when the iframe
  // holds an error page (origin null) instead of a live MFE.
  const safeSend = (msg) => {
    const win = mfeIframe.value?.contentWindow
    if (!win) return
    try {
      win.postMessage(msg, getMfeTargetOrigin(mfeUrls[props.mfeName]))
    } catch {
      // iframe not yet ready or pointing at an error page — ignore
    }
  }

  // Listen for token changes in the shell and forward to iframe
  const handleTokenChange = (event) => {
    if (event.detail?.token) {
      console.log(`[MFE: ${props.mfeName}] Token changed, forwarding to iframe`)
      safeSend({ type: 'plate:auth:token', token: event.detail.token })
    }
  }

  // Listen for permission changes in the shell and forward to iframe
  const handlePermissionsChange = (event) => {
    if (event.detail) {
      console.log(`[MFE: ${props.mfeName}] Permissions changed, forwarding to iframe:`, event.detail)
      safeSend({ type: 'plate:permissions:changed', permissions: event.detail })
    }
  }

  // Listen for theme changes and forward to iframe
  const themeObserver = new MutationObserver(() => {
    const isDark = document.documentElement.classList.contains('dark')
    console.log(`[MFE: ${props.mfeName}] Theme changed, forwarding to iframe:`, isDark ? 'dark' : 'light')
    safeSend({ type: 'plate:theme:changed', theme: isDark ? 'dark' : 'light' })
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

  // Respond to a token pull from the embedded MFE. The load-time/token-change
  // broadcasts above are timing-dependent (an iframe that finishes booting
  // after the shell already broadcast its token never receives it). Letting the
  // MFE ask for the token when its own listener is ready closes that race —
  // the iframe requests on mount and we reply with the current token.
  const handleTokenRequest = (event) => {
    if (event.data?.type === 'plate:auth:request-token') {
      const token = window.__PLATE_AUTH_TOKEN__ || localStorage.getItem('plate_auth_token')
      const authEnabled = (window.__PLATE_CONFIG__ || {}).AUTH_ENABLED !== false
      if (token) {
        console.log(`[MFE: ${props.mfeName}] Token requested by iframe, replying`)
        safeSend({ type: 'plate:auth:token', token })
        const permissions = window.__PLATE_USER_PERMISSIONS__
        if (permissions) safeSend({ type: 'plate:permissions:changed', permissions })
      } else if (!authEnabled) {
        // OSS / auth-disabled mode: no token will ever come. Tell the MFE to
        // render anyway — its backend isn't enforcing auth either.
        console.log(`[MFE: ${props.mfeName}] Auth disabled, signalling MFE to render`)
        safeSend({ type: 'plate:auth:disabled' })
      } else {
        console.warn(`[MFE: ${props.mfeName}] Token requested by iframe but none available yet`)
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
  window.addEventListener('message', handleTokenRequest)

  // Cleanup on unmount
  return () => {
    window.removeEventListener('plate:auth:token-changed', handleTokenChange)
    window.removeEventListener('plate:permissions:changed', handlePermissionsChange)
    window.removeEventListener('message', handleMfeRouteChange)
    window.removeEventListener('message', handleTokenRequest)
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
  chat: _cfg.CHAT_MFE_URL || 'http://localhost:3006',
  agents: _cfg.AGENTS_MFE_URL || 'http://localhost:3007',
  cost: _cfg.COST_MFE_URL || 'http://localhost:3008'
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
  const base = mfeUrls[props.mfeName]
  if (!base) {
    error.value = `Unknown micro frontend: ${props.mfeName}`
    return ''
  }
  // Deep-link: pass sub-path so the MFE navigates to the right page on initial load.
  // route.params.pathMatch stays stable during in-iframe navigation (MFE uses
  // window.history.pushState which bypasses Vue Router), so this doesn't cause reloads.
  const pathMatch = route.params.pathMatch
  const subPath = Array.isArray(pathMatch) ? pathMatch.join('/') : (pathMatch || '')
  const url = subPath ? `${base}/${props.mfeName}/${subPath}` : base
  console.log(`Loading ${props.mfeName} micro frontend from ${url}`)
  return url
})

function retry() {
  error.value = null
}
</script>
