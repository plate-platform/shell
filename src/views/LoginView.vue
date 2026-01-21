<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <!-- Animated background -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-blob"></div>
      <div class="absolute top-0 right-1/4 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div class="absolute bottom-0 left-1/3 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
    </div>

    <!-- Login card -->
    <div class="relative z-10 w-full max-w-md px-6">
      <div class="backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-8">
        <!-- Logo and title -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg mb-4">
            <span class="text-white font-bold text-3xl">P</span>
          </div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {{ config.APP_TITLE || 'Plate Platform' }}
          </h1>
          <p class="text-gray-600 dark:text-gray-400">
            Platform Engineering Solution
          </p>
        </div>

        <!-- Session expired message -->
        <div v-if="sessionExpired" class="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
          <div class="flex items-start gap-3">
            <ExclamationTriangleIcon class="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p class="text-sm font-semibold text-amber-900 dark:text-amber-200">Session Expired</p>
              <p class="text-sm text-amber-700 dark:text-amber-300 mt-1">Your session has expired. Please sign in again to continue.</p>
            </div>
          </div>
        </div>

        <!-- Error message -->
        <div v-else-if="error" class="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <div class="flex items-start gap-3">
            <ExclamationTriangleIcon class="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div class="text-sm text-red-700 dark:text-red-300">
              {{ error }}
            </div>
          </div>
        </div>

        <!-- Login button -->
        <button
          @click="handleLogin"
          :disabled="isLoading"
          class="w-full btn btn-primary py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          <span v-if="!isLoading" class="flex items-center justify-center gap-2">
            <ArrowRightOnRectangleIcon class="w-6 h-6" />
            Sign in with SSO
          </span>
          <span v-else class="flex items-center justify-center gap-2">
            <ArrowPathIcon class="w-6 h-6 animate-spin" />
            Redirecting...
          </span>
        </button>

        <!-- Info message -->
        <div class="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Secure authentication via {{ config.AUTH_AUTHORITY ? 'Authentik' : 'SSO' }}</p>
        </div>

        <!-- Features -->
        <div class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div class="grid grid-cols-2 gap-4 text-xs">
            <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <CheckCircleIcon class="w-4 h-4 text-green-500" />
              <span>Secure OIDC</span>
            </div>
            <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <CheckCircleIcon class="w-4 h-4 text-green-500" />
              <span>Auto Refresh</span>
            </div>
            <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <CheckCircleIcon class="w-4 h-4 text-green-500" />
              <span>Multi-Factor</span>
            </div>
            <div class="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <CheckCircleIcon class="w-4 h-4 text-green-500" />
              <span>SSO Ready</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>© 2026 Plate Platform • Built for Platform Engineering</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import {
  ArrowRightOnRectangleIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const route = useRoute()
const { login, error, isLoading } = useAuth()
const config = window.__PLATE_CONFIG__ || {}

const sessionExpired = computed(() => route.query.expired === 'true')

async function handleLogin() {
  try {
    const redirectPath = route.query.redirect || '/dashboard'
    await login(redirectPath)
  } catch (err) {
    console.error('Login error:', err)
  }
}
</script>

<style scoped>
@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
</style>
