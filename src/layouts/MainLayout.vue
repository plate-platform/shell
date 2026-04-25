<template>
  <!-- Show loading state while checking auth -->
  <div v-if="!isAuthenticated && isLoading" class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
    <div class="text-center">
      <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
        <span class="text-white font-bold text-2xl">P</span>
      </div>
      <div class="flex items-center gap-3 justify-center">
        <svg class="animate-spin h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span class="text-slate-600 dark:text-slate-300 font-medium">Authenticating...</span>
      </div>
    </div>
  </div>

  <!-- Main layout - only show when authenticated -->
  <div v-else-if="!isAuthEnabled || isAuthenticated" class="flex h-screen bg-slate-100 dark:bg-slate-900 overflow-hidden">
    <!-- Clean Sidebar -->
    <aside
      :class="[
        'flex-shrink-0 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 relative z-20 transition-all duration-300 ease-out',
        sidebarCollapsed ? 'w-[72px]' : 'w-64'
      ]"
    >
      <div class="flex flex-col h-full">
        <!-- Logo Header -->
        <div class="h-16 flex items-center px-4 border-b border-slate-100 dark:border-slate-700/50 gap-2">
          <!-- Logo -->
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
            <span class="text-white font-bold text-lg">P</span>
          </div>
          <!-- Brand text - slides out when collapsed -->
          <div
            :class="[
              'transition-all duration-300 overflow-hidden whitespace-nowrap flex-1 min-w-0',
              sidebarCollapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
            ]"
          >
            <h1 class="text-base font-semibold text-slate-900 dark:text-white truncate">{{ config.APP_TITLE || 'Plate' }}</h1>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 -mt-0.5">Platform Engineering</p>
          </div>
          <!-- Collapse / expand button — always visible -->
          <button
            @click="sidebarCollapsed = !sidebarCollapsed"
            class="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-200"
            :title="sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
          >
            <svg
              :class="['w-4 h-4 transition-transform duration-300', sidebarCollapsed ? 'rotate-180' : '']"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7M18 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 overflow-y-auto py-4 px-3">
          <!-- Dashboard -->
          <div class="mb-6">
            <router-link
              to="/dashboard"
              :class="[
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                $route.path === '/dashboard'
                  ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-white'
              ]"
              :title="sidebarCollapsed ? 'Dashboard' : ''"
            >
              <HomeIcon class="w-5 h-5 flex-shrink-0" />
              <span 
                :class="[
                  'text-sm font-medium transition-all duration-300',
                  sidebarCollapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'
                ]"
              >Dashboard</span>
            </router-link>
          </div>

          <!-- Plate Assistant — full-page nav + side-panel toggle -->
          <div
            class="mb-4 flex items-center rounded-lg relative transition-all duration-200"
            :class="$route.path === '/ai-chat'
              ? 'bg-violet-50 dark:bg-violet-500/10'
              : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'"
          >
            <!-- Active indicator bar -->
            <span
              v-if="$route.path === '/ai-chat'"
              class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-violet-500 rounded-r-full"
            ></span>
            <!-- Full-page nav link -->
            <router-link
              to="/ai-chat"
              class="flex items-center gap-3 px-3 py-2.5 flex-1 min-w-0"
              :class="$route.path === '/ai-chat'
                ? 'text-violet-600 dark:text-violet-400'
                : 'text-slate-600 dark:text-slate-400'"
              :title="sidebarCollapsed ? 'Plate Assistant' : ''"
            >
              <SparklesIcon class="w-5 h-5 flex-shrink-0" />
              <span
                :class="[
                  'text-sm font-medium transition-all duration-300 truncate',
                  sidebarCollapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'
                ]"
              >Plate Assistant</span>
            </router-link>
            <!-- Panel toggle button — sibling to router-link, not nested inside it -->
            <button
              v-if="!sidebarCollapsed"
              @click="chatPanelOpen = !chatPanelOpen"
              :class="[
                'p-1.5 mr-2 rounded transition-all duration-200 flex-shrink-0',
                chatPanelOpen
                  ? 'text-violet-600 dark:text-violet-400 bg-violet-100 dark:bg-violet-500/20'
                  : 'text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-100 dark:hover:bg-violet-500/10'
              ]"
              :title="chatPanelOpen ? 'Close panel' : 'Open panel'"
            >
              <ViewColumnsIcon class="w-4 h-4" />
            </button>
          </div>

          <!-- Services -->
          <div>
            <p
              :class="[
                'text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 transition-all duration-300',
                sidebarCollapsed ? 'text-center' : 'px-3'
              ]"
            >
              {{ sidebarCollapsed ? '•••' : 'Services' }}
            </p>
            <ul class="space-y-1">
              <li v-for="service in services" :key="service.name">
                <router-link
                  :to="service.path"
                  :class="[
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                    $route.path.startsWith(service.path)
                      ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-white'
                  ]"
                  :title="sidebarCollapsed ? service.name : ''"
                >
                  <!-- Active indicator bar -->
                  <span
                    v-if="$route.path.startsWith(service.path)"
                    class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-blue-600 rounded-r-full"
                  ></span>
                  <component :is="service.icon" class="w-5 h-5 flex-shrink-0" />
                  <span
                    :class="[
                      'text-sm font-medium flex-1 transition-all duration-300',
                      sidebarCollapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'
                    ]"
                  >{{ service.name }}</span>
                  <span
                    v-if="!sidebarCollapsed && service.badge"
                    :class="[
                      'text-[10px] font-semibold px-1.5 py-0.5 rounded',
                      service.badgeClass
                    ]"
                  >{{ service.badge }}</span>
                </router-link>
              </li>
            </ul>
          </div>
        </nav>

        <!-- Bottom Section -->
        <div class="border-t border-slate-100 dark:border-slate-700/50 p-3 space-y-2">
          <!-- Theme Toggle -->
          <button
            @click="toggle"
            :class="[
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50',
              sidebarCollapsed ? 'justify-center' : ''
            ]"
            :title="sidebarCollapsed ? (isDark ? 'Light Mode' : 'Dark Mode') : ''"
          >
            <SunIcon v-if="isDark" class="w-5 h-5 flex-shrink-0" />
            <MoonIcon v-else class="w-5 h-5 flex-shrink-0" />
            <span 
              :class="[
                'text-sm font-medium transition-all duration-300',
                sidebarCollapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'
              ]"
            >{{ isDark ? 'Light Mode' : 'Dark Mode' }}</span>
          </button>

          <!-- User Menu Component -->
          <UserMenu v-if="userProfile" :sidebar-collapsed="sidebarCollapsed" />
        </div>

        <!-- Sidebar edge handle — appears on hover -->
        <div
          @click="sidebarCollapsed = !sidebarCollapsed"
          class="absolute -right-4 top-0 bottom-0 w-8 flex items-center justify-center cursor-pointer group z-30"
        >
          <div class="absolute inset-0"></div>
          <div class="w-1.5 h-12 rounded-full bg-slate-200 dark:bg-slate-600 opacity-0 group-hover:opacity-100 group-hover:bg-blue-500 group-hover:h-16 group-active:bg-blue-600 group-active:h-14 transition-all duration-300"></div>
          <div class="absolute flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white shadow-lg opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-200">
            <svg :class="['w-3.5 h-3.5 transition-transform duration-300', sidebarCollapsed ? 'rotate-180' : '']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </div>
        </div>

      </div>
    </aside>

    <!-- Main Content + optional side panel -->
    <div class="flex-1 flex relative">
      <!-- Page area -->
      <div class="flex-1 flex flex-col overflow-hidden">
        <!-- Clean Header -->
        <header v-if="showShellHeader" class="h-14 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
          <div class="h-full px-6 flex items-center justify-between">
            <!-- Page Title -->
            <div class="flex items-center gap-2">
              <h2 class="text-lg font-semibold text-slate-900 dark:text-white">
                {{ $route.meta.title || 'Dashboard' }}
              </h2>
              <span v-if="$route.meta.subtitle" class="text-sm text-slate-500 dark:text-slate-400">
                / {{ $route.meta.subtitle }}
              </span>
            </div>

            <!-- Header Actions -->
            <div class="flex items-center gap-2">
              <button
                class="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors relative"
                title="Notifications"
              >
                <BellIcon class="w-5 h-5" />
                <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button
                class="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                title="Search"
              >
                <MagnifyingGlassIcon class="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <!-- Content Area -->
        <main class="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900">
          <router-view />
        </main>
      </div>

      <!-- Panel edge handle — straddles the boundary, moves with the panel -->
      <div
        @click="chatPanelOpen = !chatPanelOpen"
        :class="[
          'absolute top-0 bottom-0 w-8 flex items-center justify-center cursor-pointer group z-30 transition-all duration-300 ease-out',
          chatPanelOpen ? 'right-[384px]' : '-right-4'
        ]"
      >
        <div class="absolute inset-0"></div>
        <div class="w-1.5 h-12 rounded-full bg-slate-200 dark:bg-slate-600 opacity-0 group-hover:opacity-100 group-hover:bg-blue-500 group-hover:h-16 group-active:bg-blue-600 group-active:h-14 transition-all duration-300"></div>
        <div class="absolute flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white shadow-lg opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-200">
          <svg :class="['w-3.5 h-3.5 transition-transform duration-300', chatPanelOpen ? '' : 'rotate-180']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <!-- Plate Assistant side panel — slides in from the right -->
      <div
        :style="{ width: chatPanelOpen ? '400px' : '0' }"
        class="flex-shrink-0 overflow-hidden transition-all duration-300 ease-out"
      >
        <div class="w-[400px] h-full flex flex-col bg-white dark:bg-slate-800 border-l border-slate-200 dark:border-slate-700">
          <!-- Panel header -->
          <div class="h-14 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center flex-shrink-0">
                <SparklesIcon class="w-4 h-4 text-white" />
              </div>
              <span class="text-sm font-semibold text-slate-900 dark:text-white">Plate Assistant</span>
            </div>
            <button
              @click="chatPanelOpen = false"
              class="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
              title="Close panel"
            >
              <XMarkIcon class="w-4 h-4" />
            </button>
          </div>
          <!-- Chat content -->
          <div class="flex-1 overflow-hidden">
            <AIChatView v-if="chatPanelOpen" panel-mode />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useDarkMode } from '@/composables/useDarkMode'
import UserMenu from '@/components/UserMenu.vue'
import AIChatView from '@/views/AIChatView.vue'
import {
  HomeIcon,
  ServerIcon,
  RocketLaunchIcon,
  BeakerIcon,
  CubeIcon,
  SparklesIcon,
  SunIcon,
  MoonIcon,
  BellIcon,
  MagnifyingGlassIcon,
  ViewColumnsIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'

const config = window.__PLATE_CONFIG__ || {}
const { isAuthenticated, isAuthEnabled, userProfile, isLoading } = useAuth()
const { isDark, toggle } = useDarkMode()
const route = useRoute()

const sidebarCollapsed = ref(false)
const chatPanelOpen = ref(false)
const showShellHeader = computed(() => route.name !== 'ai-chat')

const services = [
  {
    name: 'Origin',
    path: '/origin',
    icon: ServerIcon,
    badge: 'NEW',
    badgeClass: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300'
  },
  {
    name: 'Workloads',
    path: '/workloads',
    icon: CubeIcon,
  },
  {
    name: 'Flows',
    path: '/flows',
    icon: RocketLaunchIcon,
    badge: '3',
    badgeClass: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300'
  },
  {
    name: 'Assure',
    path: '/assure/test-projects',
    icon: BeakerIcon,
  },
]
</script>

