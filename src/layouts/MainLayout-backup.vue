<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-64 flex-shrink-0 glass-panel border-r-2 relative z-20">
      <div class="flex flex-col h-full">
        <!-- Logo -->
        <div class="flex items-center h-16 px-6 border-b border-white/10 dark:border-gray-700/50">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <span class="text-white font-bold text-xl">P</span>
            </div>
            <div>
              <h1 class="text-lg font-bold text-gradient">{{ config.APP_TITLE }}</h1>
              <p class="text-xs text-gray-500 dark:text-gray-400">Platform Eng.</p>
            </div>
          </div>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 overflow-y-auto p-4">
          <ul class="space-y-2">
            <li v-for="item in navigation" :key="item.name">
              <router-link
                :to="item.path"
                class="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group"
                :class="$route.path.startsWith(item.path)
                  ? 'bg-gradient-to-r from-primary-500/20 to-primary-600/20 text-primary-700 dark:text-primary-300 shadow-lg shadow-primary-500/10'
                  : 'text-gray-700 hover:bg-white/50 dark:text-gray-300 dark:hover:bg-gray-800/50 hover:shadow-md'"
              >
                <component :is="item.icon" class="w-5 h-5 transition-transform duration-200 group-hover:scale-110" :class="$route.path.startsWith(item.path) ? 'text-primary-600 dark:text-primary-400' : ''" />
                <span>{{ item.name }}</span>
              </router-link>
            </li>
          </ul>
        </nav>

        <!-- Footer -->
        <div class="p-4 border-t border-white/10 dark:border-gray-700/50 backdrop-blur-xl">
          <div class="px-4 py-2 rounded-xl bg-gradient-to-r from-primary-50/50 to-purple-50/50 dark:from-primary-900/20 dark:to-purple-900/20">
            <p class="text-xs text-center text-gray-600 dark:text-gray-400 font-medium">
              v2.0.0 • Micro Frontends
            </p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Header -->
      <header class="h-16 glass-panel border-b-2 relative z-10">
        <div class="h-full px-6 flex items-center justify-between">
          <h2 class="text-xl font-bold text-gradient">
            {{ $route.meta.title || 'Dashboard' }}
          </h2>

          <div class="flex items-center gap-4">
            <!-- Theme Toggle -->
            <button
              v-if="isFeatureEnabled"
              @click="toggle"
              class="p-2.5 text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-all duration-200 hover:scale-110 hover:shadow-lg"
              title="Toggle theme"
            >
              <SunIcon v-if="isDark" class="w-5 h-5" />
              <MoonIcon v-else class="w-5 h-5" />
            </button>

            <!-- User Menu -->
            <div v-if="isAuthenticated" class="flex items-center gap-3">
              <div class="backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 rounded-xl px-4 py-2 border border-white/20 dark:border-gray-700/30">
                <div class="text-right">
                  <p class="text-sm font-semibold text-gray-900 dark:text-white">
                    {{ userProfile?.name || 'User' }}
                  </p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">
                    {{ userProfile?.email }}
                  </p>
                </div>
              </div>
              <button
                @click="handleLogout"
                class="p-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200 hover:scale-110 hover:shadow-lg"
                title="Sign out"
              >
                <ArrowRightOnRectangleIcon class="w-5 h-5" />
              </button>
            </div>

            <!-- Login Button -->
            <button
              v-else-if="isAuthEnabled"
              @click="handleLogin"
              class="btn btn-primary px-6"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      <!-- Content Area -->
      <main class="flex-1 overflow-y-auto">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useDarkMode } from '@/composables/useDarkMode'
import {
  HomeIcon,
  ServerIcon,
  RocketLaunchIcon,
  BeakerIcon,
  CubeIcon,
  SunIcon,
  MoonIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/vue/24/outline'

const config = window.__PLATE_CONFIG__ || {}
const { isAuthenticated, userProfile, isAuthEnabled, login, logout } = useAuth()
const { isDark, isFeatureEnabled, toggle } = useDarkMode()

const navigation = [
  { name: 'Dashboard', path: '/dashboard', icon: HomeIcon },
  { name: 'Infrastructure', path: '/infrastructure', icon: ServerIcon },
  { name: 'Flows', path: '/flows', icon: RocketLaunchIcon },
  { name: 'Assure', path: '/assure', icon: BeakerIcon },
  { name: 'Workloads', path: '/workloads', icon: CubeIcon },
]

async function handleLogin() {
  await login()
}

async function handleLogout() {
  await logout()
}
</script>
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useDarkMode } from '@/composables/useDarkMode'
import {
  HomeIcon,
  ServerIcon,
  RocketLaunchIcon,
  BeakerIcon,
  CubeIcon,
  SunIcon,
  MoonIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/vue/24/outline'

const config = window.__PLATE_CONFIG__ || {}
const { isAuthenticated, userProfile, isAuthEnabled, login, logout } = useAuth()
const { isDark, isFeatureEnabled, toggle } = useDarkMode()

const navigation = [
  { name: 'Dashboard', path: '/dashboard', icon: HomeIcon },
  { name: 'Infrastructure', path: '/infrastructure', icon: ServerIcon },
  { name: 'Flows', path: '/flows', icon: RocketLaunchIcon },
  { name: 'Assure', path: '/assure', icon: BeakerIcon },
  { name: 'Workloads', path: '/workloads', icon: CubeIcon },
]

async function handleLogin() {
  await login()
}

async function handleLogout() {
  await logout()
}
</script>
