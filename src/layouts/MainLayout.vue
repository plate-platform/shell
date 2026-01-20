<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Modernized Sidebar -->
    <aside 
      :class="[
        'flex-shrink-0 glass-panel border-r-2 relative z-20 transition-all duration-300',
        sidebarCollapsed ? 'w-20' : 'w-72'
      ]"
    >
      <div class="flex flex-col h-full">
        <!-- Logo & Collapse Toggle -->
        <div class="flex items-center h-16 px-6 border-b border-white/10 dark:border-gray-700/50 justify-between">
          <div class="flex items-center gap-3 overflow-hidden">
            <div class="w-10 h-10 bg-gradient-to-br from-primary-500 via-primary-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30 animate-pulse-slow flex-shrink-0">
              <span class="text-white font-bold text-xl">P</span>
            </div>
            <div v-if="!sidebarCollapsed" class="transition-opacity duration-200">
              <h1 class="text-lg font-bold text-gradient">{{ config.APP_TITLE }}</h1>
              <p class="text-xs text-gray-500 dark:text-gray-400">Platform Engineering</p>
            </div>
          </div>
          <button
            v-if="!sidebarCollapsed"
            @click="sidebarCollapsed = true"
            class="p-1.5 hover:bg-white/30 dark:hover:bg-gray-800/30 rounded-lg transition-colors"
            title="Collapse sidebar"
          >
            <ChevronLeftIcon class="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <!-- Expand Button (when collapsed) -->
        <div v-if="sidebarCollapsed" class="px-4 py-2">
          <button
            @click="sidebarCollapsed = false"
            class="w-full p-2 hover:bg-white/30 dark:hover:bg-gray-800/30 rounded-lg transition-colors"
            title="Expand sidebar"
          >
            <ChevronRightIcon class="w-5 h-5 mx-auto text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 overflow-y-auto p-4 space-y-6">
          <!-- Main Section -->
          <div>
            <h3 
              v-if="!sidebarCollapsed" 
              class="px-4 mb-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider"
            >
              Main
            </h3>
            <ul class="space-y-1">
              <li>
                <router-link
                  to="/dashboard"
                  class="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group relative"
                  :class="$route.path === '/dashboard'
                    ? 'bg-gradient-to-r from-primary-500/20 to-primary-600/20 text-primary-700 dark:text-primary-300 shadow-lg shadow-primary-500/10'
                    : 'text-gray-700 hover:bg-white/50 dark:text-gray-300 dark:hover:bg-gray-800/50 hover:shadow-md'"
                  :title="sidebarCollapsed ? 'Dashboard' : ''"
                >
                  <HomeIcon class="w-5 h-5 transition-transform duration-200 group-hover:scale-110 flex-shrink-0" />
                  <span v-if="!sidebarCollapsed" class="flex-1">Dashboard</span>
                  <span 
                    v-if="!sidebarCollapsed && $route.path === '/dashboard'" 
                    class="w-2 h-2 bg-primary-500 rounded-full animate-pulse"
                  ></span>
                </router-link>
              </li>
            </ul>
          </div>

          <!-- Services Section -->
          <div>
            <button
              v-if="!sidebarCollapsed"
              @click="servicesExpanded = !servicesExpanded"
              class="w-full flex items-center justify-between px-4 mb-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              <span>Services</span>
              <ChevronDownIcon 
                class="w-4 h-4 transition-transform duration-200" 
                :class="{ 'rotate-180': servicesExpanded }"
              />
            </button>
            <div 
              v-if="sidebarCollapsed" 
              class="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent mb-2"
            ></div>
            <ul v-show="servicesExpanded || sidebarCollapsed" class="space-y-1">
              <li v-for="service in services" :key="service.name">
                <router-link
                  :to="service.path"
                  class="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group relative"
                  :class="$route.path.startsWith(service.path)
                    ? 'bg-gradient-to-r from-primary-500/20 to-primary-600/20 text-primary-700 dark:text-primary-300 shadow-lg shadow-primary-500/10'
                    : 'text-gray-700 hover:bg-white/50 dark:text-gray-300 dark:hover:bg-gray-800/50 hover:shadow-md'"
                  :title="sidebarCollapsed ? service.name : ''"
                >
                  <div 
                    class="w-5 h-5 flex items-center justify-center flex-shrink-0"
                    :class="service.colorClass"
                  >
                    <component :is="service.icon" class="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                  </div>
                  <span v-if="!sidebarCollapsed" class="flex-1">{{ service.name }}</span>
                  <span 
                    v-if="!sidebarCollapsed && service.badge" 
                    class="px-2 py-0.5 text-xs font-bold rounded-full"
                    :class="service.badgeClass"
                  >
                    {{ service.badge }}
                  </span>
                </router-link>
              </li>
            </ul>
          </div>

          <!-- Settings Section -->
          <div v-if="!sidebarCollapsed">
            <h3 class="px-4 mb-2 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Settings
            </h3>
            <ul class="space-y-1">
              <li>
                <button
                  @click="toggle"
                  class="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group text-gray-700 hover:bg-white/50 dark:text-gray-300 dark:hover:bg-gray-800/50 hover:shadow-md"
                >
                  <SunIcon v-if="isDark" class="w-5 h-5 transition-transform duration-200 group-hover:rotate-180" />
                  <MoonIcon v-else class="w-5 h-5 transition-transform duration-200 group-hover:-rotate-12" />
                  <span class="flex-1 text-left">{{ isDark ? 'Light Mode' : 'Dark Mode' }}</span>
                </button>
              </li>
            </ul>
          </div>
        </nav>

        <!-- User Profile Footer -->
        <div class="p-4 border-t border-white/10 dark:border-gray-700/50 backdrop-blur-xl">
          <div v-if="isAuthenticated" class="space-y-2">
            <div 
              v-if="!sidebarCollapsed"
              class="px-4 py-3 rounded-xl bg-gradient-to-r from-primary-50/50 to-purple-50/50 dark:from-primary-900/20 dark:to-purple-900/20"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  {{ userInitials }}
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-semibold text-gray-900 dark:text-white truncate">
                    {{ userProfile?.name || 'User' }}
                  </p>
                  <p class="text-xs text-gray-600 dark:text-gray-400 truncate">
                    {{ userProfile?.email }}
                  </p>
                </div>
              </div>
            </div>
            <button
              @click="handleLogout"
              class="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-all duration-200 hover:shadow-lg"
              :title="sidebarCollapsed ? 'Sign Out' : ''"
            >
              <ArrowRightOnRectangleIcon class="w-5 h-5" />
              <span v-if="!sidebarCollapsed">Sign Out</span>
            </button>
          </div>
          <div v-else-if="!sidebarCollapsed" class="px-4 py-2 rounded-xl bg-gradient-to-r from-primary-50/50 to-purple-50/50 dark:from-primary-900/20 dark:to-purple-900/20">
            <p class="text-xs text-center text-gray-600 dark:text-gray-400 font-medium">
              v2.0.0 • MFE
            </p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Modernized Header -->
      <header class="h-16 glass-panel border-b-2 relative z-10">
        <div class="h-full px-6 flex items-center justify-between">
          <!-- Breadcrumb -->
          <div class="flex items-center gap-3">
            <h2 class="text-xl font-bold text-gradient">
              {{ $route.meta.title || 'Dashboard' }}
            </h2>
            <span v-if="$route.meta.subtitle" class="text-sm text-gray-500 dark:text-gray-400">
              • {{ $route.meta.subtitle }}
            </span>
          </div>

          <div class="flex items-center gap-3">
            <!-- Quick Actions -->
            <div class="hidden md:flex items-center gap-2">
              <button
                class="p-2.5 text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-all duration-200 hover:scale-110 hover:shadow-lg relative"
                title="Notifications"
              >
                <BellIcon class="w-5 h-5" />
                <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              </button>
              <button
                class="p-2.5 text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-all duration-200 hover:scale-110 hover:shadow-lg"
                title="Search"
              >
                <MagnifyingGlassIcon class="w-5 h-5" />
              </button>
            </div>

            <!-- Theme Toggle (mobile/collapsed) -->
            <button
              v-if="sidebarCollapsed"
              @click="toggle"
              class="p-2.5 text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-xl transition-all duration-200 hover:scale-110 hover:shadow-lg"
              title="Toggle theme"
            >
              <SunIcon v-if="isDark" class="w-5 h-5" />
              <MoonIcon v-else class="w-5 h-5" />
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
import { ref, computed } from 'vue'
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
  ArrowRightOnRectangleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  BellIcon,
  MagnifyingGlassIcon
} from '@heroicons/vue/24/outline'

const config = window.__PLATE_CONFIG__ || {}
const { isAuthenticated, userProfile, logout } = useAuth()
const { isDark, toggle } = useDarkMode()

const sidebarCollapsed = ref(false)
const servicesExpanded = ref(true)

const services = [
  { 
    name: 'Infrastructure', 
    path: '/infrastructure', 
    icon: ServerIcon,
    colorClass: 'text-blue-600 dark:text-blue-400',
    badge: 'NEW',
    badgeClass: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
  },
  { 
    name: 'Flows', 
    path: '/flows', 
    icon: RocketLaunchIcon,
    colorClass: 'text-purple-600 dark:text-purple-400',
    badge: '3',
    badgeClass: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300'
  },
  { 
    name: 'Assure', 
    path: '/assure', 
    icon: BeakerIcon,
    colorClass: 'text-green-600 dark:text-green-400',
  },
  { 
    name: 'Workloads', 
    path: '/workloads', 
    icon: CubeIcon,
    colorClass: 'text-orange-600 dark:text-orange-400',
  },
]

const userInitials = computed(() => {
  if (!userProfile.value?.name) return 'U'
  const names = userProfile.value.name.split(' ')
  if (names.length >= 2) {
    return names[0][0] + names[names.length - 1][0]
  }
  return names[0][0]
})

async function handleLogout() {
  try {
    await logout()
  } catch (err) {
    console.error('Logout error:', err)
    // Force logout even if error
    window.location.href = '/'
  }
}
</script>

