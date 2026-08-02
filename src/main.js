import './style.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { initRegistry, registerMfe } from './router/registry'
import { defaultManifests } from './router/defaults'
import { useAuth } from './composables/useAuth'
import { useDarkMode } from './composables/useDarkMode'
import { installRegistry } from './assistant/registry'
import { init } from '@module-federation/runtime'
import { loadFeatures, getConfig } from '@plate/shell-sdk'

const config = getConfig()

// Wire the router registry — MFE manifests added after this point
// will be injected into the 'layout' route via router.addRoute()
initRegistry(router)
for (const manifest of defaultManifests) {
  registerMfe(manifest)
}

// agentsFactoryEnterpriseMfe is never actually in the federation chain under
// `vite dev` — @originjs/vite-plugin-federation only serves a working
// remoteEntry.js from a production build (see
// plate-platform-enterprise/mfe/CLAUDE.md). Under dev its remoteEntry.js just
// 404s to the SPA's index.html, so it's loaded below as a direct dev-server
// import of its manifest source instead.
const DIRECT_IMPORT_MFES = new Set(['agentsFactoryEnterpriseMfe'])

const remoteEntries = Object.entries(config.MFE_REMOTES ?? {})
  .filter(([name]) => !DIRECT_IMPORT_MFES.has(name))
  .map(([name, remote]) => ({
    name,
    entry: remote.url,
  }))

if (remoteEntries.length > 0) {
  init({
    name: 'shell',
    remotes: remoteEntries,
    shared: {
      vue: { singleton: true },
      'vue-router': { singleton: true },
      pinia: { singleton: true },
    },
  })
}

for (const name of DIRECT_IMPORT_MFES) {
  const remote = config.MFE_REMOTES?.[name]
  if (!remote) continue
  const manifestUrl = new URL('src/manifest.ts', remote.url).href
  ;(async () => {
    try {
      const manifestMod = await import(/* @vite-ignore */ manifestUrl)
      const manifest = manifestMod.default
      if (manifest?.setup) {
        manifest.setup()
        registerMfe(manifest)
        console.log(`[Shell] ✓ Registered ${name} (direct import)`)
      }
    } catch (e) {
      console.warn(`[Shell] Failed to load ${name}:`, e.message)
    }
  })()
}

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

installRegistry()

const { init: initAuth } = useAuth()
const { init: initDarkMode } = useDarkMode()

initDarkMode()

Promise.allSettled([
  initAuth(),
  loadFeatures(config.FEATURE_ENDPOINTS ?? []),
]).then(() => {
  app.mount('#app')
}).catch(() => {
  app.mount('#app')
})
