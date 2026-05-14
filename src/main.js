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

const remoteEntries = Object.entries(config.MFE_REMOTES ?? {}).map(([name, remote]) => ({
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
