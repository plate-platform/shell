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
        // Check if auth is enabled
        const config = window.__PLATE_CONFIG__ || {}
        const authEnabled = config.AUTH_ENABLED !== false
        
        if (!authEnabled) {
          return '/dashboard'
        }
        
        // Check if user is authenticated
        const oidcStorageKey = Object.keys(localStorage).find(key => 
          key.startsWith('oidc.user:') || key.startsWith('user:')
        )
        
        if (oidcStorageKey) {
          const userData = JSON.parse(localStorage.getItem(oidcStorageKey))
          const isAuthenticated = userData && !userData.expired && userData.access_token
          
          if (isAuthenticated) {
            return '/dashboard'
          }
        }
        
        // Not authenticated, redirect to login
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
      path: '/',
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
        {
          path: 'origin/:pathMatch(.*)*',
          name: 'origin',
          component: () => import('@/views/MicroFrontendView.vue'),
          props: { mfeName: 'origin' },
          meta: { title: 'Origin' }
        },
        {
          path: 'workloads/:pathMatch(.*)*',
          name: 'workloads',
          component: () => import('@/views/MicroFrontendView.vue'),
          props: { mfeName: 'workloads' },
          meta: { title: 'Workloads' }
        },
        {
          path: 'flows/:pathMatch(.*)*',
          name: 'flows',
          component: () => import('@/views/MicroFrontendView.vue'),
          props: { mfeName: 'flows' },
          meta: { title: 'Flows' }
        },
        {
          path: 'assure/:pathMatch(.*)*',
          name: 'assure',
          component: () => import('@/views/MicroFrontendView.vue'),
          props: { mfeName: 'assure' },
          meta: { title: 'Assure' }
        },
        {
          path: 'plateai/:pathMatch(.*)*',
          name: 'plateai',
          component: () => import('@/views/MicroFrontendView.vue'),
          props: { mfeName: 'plateai' },
          meta: { title: 'Plate AI' }
        },
        {
          path: 'agents/:pathMatch(.*)*',
          name: 'agents',
          component: () => import('@/views/MicroFrontendView.vue'),
          props: { mfeName: 'agents' },
          meta: { title: 'Agent Factory' }
        },

      ]
    }
  ]
})

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const config = window.__PLATE_CONFIG__ || {}
  const authEnabled = config.AUTH_ENABLED !== false
  
  // If auth is disabled, allow all routes
  if (!authEnabled) {
    next()
    return
  }

  // Public routes that don't require authentication
  if (to.meta.public) {
    next()
    return
  }

  // Check if user is authenticated
  // We check localStorage directly since composable might not be initialized yet
  const oidcStorageKey = Object.keys(localStorage).find(key => 
    key.startsWith('oidc.user:') || key.startsWith('user:')
  )
  
  if (oidcStorageKey) {
    try {
      const userData = JSON.parse(localStorage.getItem(oidcStorageKey))
      
      // Check if token exists and is not expired
      if (userData && userData.access_token) {
        // Check expiration
        const now = Math.floor(Date.now() / 1000)
        const isExpired = userData.expires_at && userData.expires_at <= now
        
        if (!isExpired) {
          next()
          return
        } else {
          // Token expired, clean up and redirect to login
          console.log('Token expired in router guard, cleaning up')
          localStorage.removeItem(oidcStorageKey)
          localStorage.removeItem('plate_auth_token')
          next({
            path: '/login',
            query: { redirect: to.fullPath, expired: 'true' }
          })
          return
        }
      }
    } catch (err) {
      console.error('Error parsing user data:', err)
      // Clean up corrupted data
      localStorage.removeItem(oidcStorageKey)
    }
  }

  // Not authenticated, redirect to login
  next({
    path: '/login',
    query: { redirect: to.fullPath }
  })
})

export default router
