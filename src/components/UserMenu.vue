<template>
  <div class="relative" ref="menuRef">
    <!-- User Profile Trigger -->
    <button
      @click="isOpen = !isOpen"
      :class="[
        'w-full rounded-lg transition-all duration-200',
        sidebarCollapsed ? 'p-2' : 'p-3',
        isOpen 
          ? 'bg-blue-50 dark:bg-blue-500/10' 
          : 'bg-slate-50 dark:bg-slate-700/30 hover:bg-slate-100 dark:hover:bg-slate-700/50'
      ]"
    >
      <div :class="['flex items-center', sidebarCollapsed ? 'justify-center' : 'gap-3']">
        <!-- Avatar -->
        <div 
          class="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0 ring-2 ring-white dark:ring-slate-800"
          :title="sidebarCollapsed ? userProfile?.name : ''"
        >
          {{ userInitials }}
        </div>
        <!-- User Info -->
        <div 
          :class="[
            'flex-1 min-w-0 text-left transition-all duration-300',
            sidebarCollapsed ? 'w-0 opacity-0 overflow-hidden' : 'w-auto opacity-100'
          ]"
        >
          <p class="text-sm font-medium text-slate-900 dark:text-white truncate">
            {{ userProfile?.name || userProfile?.preferred_username || 'User' }}
          </p>
          <p class="text-xs text-slate-500 dark:text-slate-400 truncate">
            {{ userProfile?.email }}
          </p>
        </div>
        <!-- Chevron -->
        <ChevronUpIcon 
          v-if="!sidebarCollapsed"
          :class="[
            'w-4 h-4 text-slate-400 transition-transform duration-200',
            isOpen ? '' : 'rotate-180'
          ]"
        />
      </div>
    </button>

    <!-- Dropdown Menu -->
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 translate-y-2 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-2 scale-95"
    >
      <div
        v-if="isOpen"
        :class="[
          'absolute z-50 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden',
          sidebarCollapsed 
            ? 'left-full ml-2 bottom-0 w-72' 
            : 'left-0 right-0 bottom-full mb-2'
        ]"
      >
        <!-- User Header -->
        <div class="px-4 py-4 bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">
              {{ userInitials }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="font-semibold truncate">
                {{ userProfile?.name || userProfile?.preferred_username || 'User' }}
              </p>
              <p class="text-sm text-blue-100 truncate">
                {{ userProfile?.email }}
              </p>
            </div>
          </div>
          <!-- Role/Group badges -->
          <div v-if="userGroups.length > 0" class="mt-3 flex flex-wrap gap-1">
            <span 
              v-for="group in userGroups.slice(0, 3)" 
              :key="group"
              class="px-2 py-0.5 text-[10px] font-medium bg-white/20 rounded-full"
            >
              {{ group }}
            </span>
            <span 
              v-if="userGroups.length > 3"
              class="px-2 py-0.5 text-[10px] font-medium bg-white/20 rounded-full"
            >
              +{{ userGroups.length - 3 }} more
            </span>
          </div>
        </div>

        <!-- Menu Items -->
        <div class="py-2">
          <!-- View Profile -->
          <button
            @click="openProfileModal"
            class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
          >
            <UserCircleIcon class="w-5 h-5 text-slate-400" />
            <span>View Profile</span>
          </button>

          <!-- API Tokens -->
          <button
            @click="openApiTokens"
            class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
          >
            <KeyIcon class="w-5 h-5 text-slate-400" />
            <span>API Tokens</span>
          </button>

          <div class="my-2 border-t border-slate-200 dark:border-slate-700"></div>

          <!-- Theme Toggle -->
          <button
            @click="toggleTheme"
            class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
          >
            <SunIcon v-if="isDark" class="w-5 h-5 text-slate-400" />
            <MoonIcon v-else class="w-5 h-5 text-slate-400" />
            <span>{{ isDark ? 'Light Mode' : 'Dark Mode' }}</span>
            <div 
              :class="[
                'ml-auto w-8 h-5 rounded-full p-0.5 transition-colors',
                isDark ? 'bg-blue-500' : 'bg-slate-300'
              ]"
            >
              <div 
                :class="[
                  'w-4 h-4 bg-white rounded-full shadow transition-transform',
                  isDark ? 'translate-x-3' : 'translate-x-0'
                ]"
              ></div>
            </div>
          </button>

          <!-- Help & Documentation -->
          <a
            href="https://docs.plate.io"
            target="_blank"
            class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
          >
            <QuestionMarkCircleIcon class="w-5 h-5 text-slate-400" />
            <span>Help & Docs</span>
            <ArrowTopRightOnSquareIcon class="w-3.5 h-3.5 text-slate-400 ml-auto" />
          </a>

          <div class="my-2 border-t border-slate-200 dark:border-slate-700"></div>

          <!-- Sign Out -->
          <button
            @click="handleLogout"
            class="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
          >
            <ArrowRightOnRectangleIcon class="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>

        <!-- Session Info -->
        <div class="px-4 py-2 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700">
          <p class="text-[10px] text-slate-400 dark:text-slate-500">
            Session expires: {{ sessionExpiry }}
          </p>
        </div>
      </div>
    </Transition>

    <!-- Profile Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showProfileModal"
          class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          @click.self="showProfileModal = false"
        >
          <Transition
            enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 scale-100"
            leave-to-class="opacity-0 scale-95"
          >
            <div
              v-if="showProfileModal"
              class="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
            >
              <!-- Modal Header -->
              <div class="px-6 py-5 bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                <div class="flex items-center justify-between">
                  <h2 class="text-lg font-semibold">User Profile</h2>
                  <button
                    @click="showProfileModal = false"
                    class="p-1 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <XMarkIcon class="w-5 h-5" />
                  </button>
                </div>
                <div class="flex items-center gap-4 mt-4">
                  <div class="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                    {{ userInitials }}
                  </div>
                  <div>
                    <p class="text-xl font-semibold">
                      {{ userProfile?.name || userProfile?.preferred_username || 'User' }}
                    </p>
                    <p class="text-blue-100">{{ userProfile?.email }}</p>
                  </div>
                </div>
              </div>

              <!-- Profile Details -->
              <div class="p-6 space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Username</label>
                    <p class="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {{ userProfile?.preferred_username || '-' }}
                    </p>
                  </div>
                  <div>
                    <label class="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">User ID</label>
                    <p class="mt-1 text-sm font-mono text-slate-900 dark:text-white truncate" :title="userProfile?.sub">
                      {{ userProfile?.sub?.slice(0, 8) }}...
                    </p>
                  </div>
                  <div>
                    <label class="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email Verified</label>
                    <p class="mt-1 text-sm font-medium">
                      <span 
                        :class="[
                          'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs',
                          userProfile?.email_verified 
                            ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400'
                        ]"
                      >
                        <CheckCircleIcon v-if="userProfile?.email_verified" class="w-3.5 h-3.5" />
                        <ExclamationCircleIcon v-else class="w-3.5 h-3.5" />
                        {{ userProfile?.email_verified ? 'Verified' : 'Not Verified' }}
                      </span>
                    </p>
                  </div>
                  <div>
                    <label class="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Auth Provider</label>
                    <p class="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      Authentik
                    </p>
                  </div>
                </div>

                <!-- Groups -->
                <div v-if="userGroups.length > 0">
                  <label class="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Groups</label>
                  <div class="mt-2 flex flex-wrap gap-2">
                    <span 
                      v-for="group in userGroups" 
                      :key="group"
                      class="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg"
                    >
                      {{ group }}
                    </span>
                  </div>
                </div>

                <!-- Roles & Capabilities -->
                <div v-if="userRoles.length > 0" class="border-t border-slate-200 dark:border-slate-700 pt-4">
                  <label class="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Roles</label>
                  <div class="mt-2 flex flex-wrap gap-2">
                    <span 
                      v-for="role in userRoles" 
                      :key="role"
                      :class="[
                        'px-2.5 py-1 text-xs font-medium rounded-lg',
                        role.includes(':admin') 
                          ? 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400' 
                          : role.includes(':editor')
                            ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400'
                            : 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400'
                      ]"
                    >
                      {{ formatRole(role) }}
                    </span>
                  </div>
                </div>

                <!-- Capabilities by Service -->
                <div v-if="userCapabilities.length > 0" class="border-t border-slate-200 dark:border-slate-700 pt-4">
                  <label class="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">What You Can Do</label>
                  <div class="mt-3 space-y-3">
                    <div v-for="service in userCapabilities" :key="service.name" class="bg-slate-50 dark:bg-slate-900/50 rounded-lg p-3">
                      <div class="flex items-center gap-2 mb-2">
                        <div :class="['w-2 h-2 rounded-full', service.color]"></div>
                        <span class="text-sm font-semibold text-slate-900 dark:text-white">{{ service.name }}</span>
                        <span 
                          :class="[
                            'ml-auto px-2 py-0.5 text-xs font-medium rounded',
                            service.level === 'Admin' 
                              ? 'bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400'
                              : service.level === 'Editor'
                                ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400'
                                : 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400'
                          ]"
                        >
                          {{ service.level }}
                        </span>
                      </div>
                      <ul class="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                        <li v-for="cap in service.capabilities" :key="cap" class="flex items-center gap-1.5">
                          <CheckCircleIcon class="w-3.5 h-3.5 text-green-500" />
                          {{ cap }}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <!-- No Permissions Warning -->
                <div v-if="userRoles.length === 0" class="border-t border-slate-200 dark:border-slate-700 pt-4">
                  <div class="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-lg p-3">
                    <div class="flex items-start gap-2">
                      <ExclamationCircleIcon class="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <p class="text-sm font-medium text-amber-800 dark:text-amber-400">No Roles Assigned</p>
                        <p class="text-xs text-amber-700 dark:text-amber-500 mt-1">
                          You don't have any roles assigned yet. Contact your administrator to get access to Plate services.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Raw Claims (collapsible) -->
                <div>
                  <button
                    @click="showRawClaims = !showRawClaims"
                    class="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
                  >
                    <ChevronDownIcon 
                      :class="[
                        'w-4 h-4 transition-transform',
                        showRawClaims ? 'rotate-180' : ''
                      ]"
                    />
                    View Raw Claims
                  </button>
                  <Transition
                    enter-active-class="transition duration-200 ease-out"
                    enter-from-class="opacity-0 max-h-0"
                    enter-to-class="opacity-100 max-h-96"
                    leave-active-class="transition duration-150 ease-in"
                    leave-from-class="opacity-100 max-h-96"
                    leave-to-class="opacity-0 max-h-0"
                  >
                    <div v-if="showRawClaims" class="mt-2 overflow-hidden">
                      <pre class="p-3 bg-slate-900 dark:bg-black rounded-lg text-xs text-slate-300 overflow-x-auto max-h-48 overflow-y-auto">{{ JSON.stringify(userProfile, null, 2) }}</pre>
                    </div>
                  </Transition>
                </div>
              </div>

              <!-- Modal Footer -->
              <div class="px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
                <button
                  @click="showProfileModal = false"
                  class="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Close
                </button>
                <button
                  @click="copyUserId"
                  class="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2"
                >
                  <ClipboardDocumentIcon class="w-4 h-4" />
                  Copy User ID
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useDarkMode } from '@/composables/useDarkMode'
import {
  ChevronUpIcon,
  ChevronDownIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  KeyIcon,
  SunIcon,
  MoonIcon,
  QuestionMarkCircleIcon,
  ArrowRightOnRectangleIcon,
  ArrowTopRightOnSquareIcon,
  XMarkIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClipboardDocumentIcon
} from '@heroicons/vue/24/outline'

const props = defineProps({
  sidebarCollapsed: {
    type: Boolean,
    default: false
  }
})

const { userProfile, logout } = useAuth()
const { isDark, toggle: toggleTheme } = useDarkMode()

const isOpen = ref(false)
const showProfileModal = ref(false)
const showRawClaims = ref(false)
const menuRef = ref(null)

const config = window.__PLATE_CONFIG__ || {}

const userInitials = computed(() => {
  const name = userProfile.value?.name || userProfile.value?.preferred_username || userProfile.value?.email || 'User'
  
  if (!name) return 'U'
  
  const names = name.split(' ')
  if (names.length >= 2) {
    return (names[0][0] + names[names.length - 1][0]).toUpperCase()
  }
  
  if (name.includes('@')) {
    return name[0].toUpperCase()
  }
  
  return name.substring(0, 2).toUpperCase()
})

const userGroups = computed(() => {
  const groups = userProfile.value?.groups || userProfile.value?.roles || []
  return Array.isArray(groups) ? groups : []
})

// Get user's mapped roles from permissions
const userRoles = computed(() => {
  const perms = window.__PLATE_USER_PERMISSIONS__
  return perms?.roles || []
})

// Format role name for display
function formatRole(role) {
  const [service, level] = role.split(':')
  const serviceNames = {
    'plate': 'Plate',
    'origin': 'Origin',
    'workloads': 'Workloads',
    'flows': 'Flows',
    'assure': 'Assure'
  }
  const levelNames = {
    'admin': 'Admin',
    'editor': 'Editor',
    'viewer': 'Viewer'
  }
  return `${serviceNames[service] || service} ${levelNames[level] || level}`
}

// Get capabilities by service based on roles
const userCapabilities = computed(() => {
  const roles = userRoles.value
  const services = []
  
  // Define what each role can do
  const capabilityMap = {
    'admin': {
      level: 'Admin',
      capabilities: ['View all resources', 'Create resources', 'Edit resources', 'Delete resources', 'Manage settings']
    },
    'editor': {
      level: 'Editor',
      capabilities: ['View all resources', 'Create resources', 'Edit resources']
    },
    'viewer': {
      level: 'Viewer',
      capabilities: ['View all resources']
    }
  }
  
  const serviceColors = {
    'plate': 'bg-purple-500',
    'origin': 'bg-blue-500',
    'workloads': 'bg-cyan-500',
    'flows': 'bg-emerald-500',
    'assure': 'bg-amber-500'
  }
  
  const serviceNames = {
    'plate': 'Plate Platform (All Services)',
    'origin': 'Origin - Platform Templates',
    'workloads': 'Workloads - App Management',
    'flows': 'Flows - CI/CD Pipelines',
    'assure': 'Assure - Test Automation'
  }
  
  // Check for plate-wide access first
  const plateRole = roles.find(r => r.startsWith('plate:'))
  if (plateRole) {
    const [_, level] = plateRole.split(':')
    const caps = capabilityMap[level]
    if (caps) {
      services.push({
        name: serviceNames['plate'],
        color: serviceColors['plate'],
        level: caps.level,
        capabilities: caps.capabilities
      })
    }
    // Plate roles cover all services, so return early
    return services
  }
  
  // Check individual service roles
  const serviceOrder = ['origin', 'workloads', 'flows', 'assure']
  for (const service of serviceOrder) {
    const serviceRole = roles.find(r => r.startsWith(`${service}:`))
    if (serviceRole) {
      const [_, level] = serviceRole.split(':')
      const caps = capabilityMap[level]
      if (caps) {
        services.push({
          name: serviceNames[service],
          color: serviceColors[service],
          level: caps.level,
          capabilities: caps.capabilities
        })
      }
    }
  }
  
  return services
})

const sessionExpiry = computed(() => {
  // Try to get expiry from token
  const token = window.__PLATE_AUTH_TOKEN__
  if (!token) return 'Unknown'
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    if (payload.exp) {
      const expDate = new Date(payload.exp * 1000)
      const now = new Date()
      const diffMs = expDate - now
      
      if (diffMs < 0) return 'Expired'
      
      const diffMins = Math.floor(diffMs / 60000)
      const diffHours = Math.floor(diffMins / 60)
      
      if (diffHours > 0) {
        return `in ${diffHours}h ${diffMins % 60}m`
      }
      return `in ${diffMins}m`
    }
  } catch (e) {
    // Ignore
  }
  return 'Unknown'
})

function openProfileModal() {
  isOpen.value = false
  showProfileModal.value = true
}

function openSettings() {
  isOpen.value = false
  // Open Authentik user settings page
  const authUrl = config.AUTH_AUTHORITY?.replace('/application/o/plate-local/', '') || 'https://authentik.konsolit.org'
  window.open(`${authUrl}/if/user/`, '_blank')
}

function openApiTokens() {
  isOpen.value = false
  // This could open a modal or navigate to a tokens page
  alert('API Tokens management coming soon!')
}

async function handleLogout() {
  isOpen.value = false
  try {
    await logout()
  } catch (err) {
    console.error('Logout error:', err)
    window.location.href = '/'
  }
}

function copyUserId() {
  if (userProfile.value?.sub) {
    navigator.clipboard.writeText(userProfile.value.sub)
    // Could add a toast notification here
  }
}

// Close menu when clicking outside
function handleClickOutside(event) {
  if (menuRef.value && !menuRef.value.contains(event.target) && !showProfileModal.value) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
