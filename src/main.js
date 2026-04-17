import './style.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useAuth } from './composables/useAuth'
import { useDarkMode } from './composables/useDarkMode'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// Initialize auth and dark mode
const { init: initAuth } = useAuth()
const { init: initDarkMode } = useDarkMode()

initDarkMode()
initAuth()
  .catch((err) => {
    console.error('Auth initialization failed:', err)
  })
  .finally(() => {
    app.mount('#app')
  })
