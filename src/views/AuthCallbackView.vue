<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
    <div class="backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-8 max-w-md w-full text-center">
      <div v-if="!error" class="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
        <ArrowPathIcon class="w-8 h-8 text-primary-600 dark:text-primary-400 animate-spin" />
      </div>
      <div v-else class="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
        <ExclamationTriangleIcon class="w-8 h-8 text-red-600 dark:text-red-400" />
      </div>
      
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        {{ error ? 'Authentication Failed' : 'Completing sign in...' }}
      </h2>
      <p class="text-gray-600 dark:text-gray-400">
        {{ error || 'Please wait while we redirect you.' }}
      </p>

      <button v-if="error" @click="retry" class="mt-6 btn btn-primary">
        Try Again
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/vue/24/outline'

const router = useRouter()
const { handleCallback } = useAuth()
const error = ref(null)

onMounted(async () => {
  try {
    const redirectPath = await handleCallback()
    router.push(redirectPath)
  } catch (err) {
    console.error('Auth callback error:', err)
    error.value = err.message || 'Failed to complete sign in. Please try again.'
  }
})

function retry() {
  router.push('/login')
}
</script>
