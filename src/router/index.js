import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import DashboardView from '@/views/DashboardView.vue'
import LoginView from '@/views/LoginView.vue'
import AuthCallbackView from '@/views/AuthCallbackView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: (to) => {
        const config = window.__PLATE_CONFIG__ || {}
        const authEnabled = config.AUTH_ENABLED !== false
        if (!authEnabled) return '/dashboard'
        const oidcStorageKey = Object.keys(localStorage).find(key =>
          key.startsWith('oidc.user:') || key.startsWith('user:')
        )
        if (oidcStorageKey) {
          const userData = JSON.parse(localStorage.getItem(oidcStorageKey))
          if (userData && !userData.expired && userData.access_token) return '/dashboard'
        }
        return '/login'
      }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { public: true, title: 'Sign In' }
    },
    {
      path: '/auth/callback',
      name: 'auth-callback',
      component: AuthCallbackView,
      meta: { public: true, title: 'Completing Sign In' }
    },
    {
      // Named 'layout' so registry.registerMfe() can inject child routes via router.addRoute('layout', ...)
      path: '/',
      name: 'layout',
      component: MainLayout,
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: DashboardView,
          meta: { title: 'Dashboard' }
        },
        {
          path: 'ai-chat',
          name: 'ai-chat',
          component: () => import('@/views/MicroFrontendView.vue'),
          props: { mfeName: 'chat' },
          meta: { title: 'AI Chat' }
        },
        // MFE routes are added dynamically by registry.registerMfe() in main.js
      ]
    }
  ]
})

router.beforeEach((to, from, next) => {
  const config = window.__PLATE_CONFIG__ || {}
  const authEnabled = config.AUTH_ENABLED !== false

  if (!authEnabled) { next(); return }
  if (to.meta.public) { next(); return }

  const oidcStorageKey = Object.keys(localStorage).find(key =>
    key.startsWith('oidc.user:') || key.startsWith('user:')
  )

  if (oidcStorageKey) {
    try {
      const userData = JSON.parse(localStorage.getItem(oidcStorageKey))
      if (userData && userData.access_token) {
        const now = Math.floor(Date.now() / 1000)
        if (!userData.expires_at || userData.expires_at > now) { next(); return }
        localStorage.removeItem(oidcStorageKey)
        localStorage.removeItem('plate_auth_token')
        next({ path: '/login', query: { redirect: to.fullPath, expired: 'true' } })
        return
      }
    } catch {
      localStorage.removeItem(oidcStorageKey)
    }
  }

  next({ path: '/login', query: { redirect: to.fullPath } })
})

export default router
