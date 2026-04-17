<template>
  <!-- Floating Chat Button -->
  <button
    v-if="!isOpen"
    @click="isOpen = true"
    class="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 z-50 flex items-center justify-center group"
    title="Open AI Agent"
  >
    <SparklesIcon class="w-7 h-7 text-white group-hover:rotate-12 transition-transform" />
    <!-- Notification badge -->
    <span class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs font-bold flex items-center justify-center animate-pulse">
      AI
    </span>
  </button>

  <!-- Floating Chat Window -->
  <transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="translate-y-full opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition-all duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-full opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed bottom-6 right-6 w-96 h-[600px] bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col z-50 overflow-hidden"
    >
      <!-- Chat Header -->
      <div class="flex items-center justify-between px-4 py-3 bg-gradient-to-br from-purple-500 to-blue-600 text-white">
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <SparklesIcon class="w-5 h-5" />
          </div>
          <div>
            <h3 class="text-sm font-semibold">AI Agent</h3>
            <p class="text-xs opacity-90">Always here to help</p>
          </div>
        </div>
        <div class="flex items-center gap-1">
          <!-- Minimize button -->
          <button
            @click="isMinimized = !isMinimized"
            class="w-8 h-8 rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center"
            :title="isMinimized ? 'Expand' : 'Minimize'"
          >
            <ChevronDownIcon v-if="!isMinimized" class="w-5 h-5" />
            <ChevronUpIcon v-else class="w-5 h-5" />
          </button>
          <!-- Close button -->
          <button
            @click="isOpen = false"
            class="w-8 h-8 rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center"
            title="Close"
          >
            <XMarkIcon class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Chat Content -->
      <div v-if="!isMinimized" class="flex-1 flex flex-col min-h-0">
        <!-- Messages Area -->
        <div 
          ref="messagesContainer"
          class="flex-1 overflow-y-auto p-4 space-y-3"
        >
          <!-- Welcome Message -->
          <div v-if="messages.length === 0" class="text-center py-8">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center mx-auto mb-3">
              <SparklesIcon class="w-6 h-6 text-white" />
            </div>
            <h3 class="text-base font-semibold text-slate-900 dark:text-white mb-1">Welcome!</h3>
            <p class="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Ask me about your platform
            </p>
            
            <!-- Quick suggestions -->
            <div class="space-y-2">
              <button
                v-for="suggestion in suggestions"
                :key="suggestion"
                @click="sendMessage(suggestion)"
                class="w-full px-3 py-2 text-left text-xs rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all text-slate-700 dark:text-slate-300"
              >
                {{ suggestion }}
              </button>
            </div>
          </div>

          <!-- Chat Messages -->
          <div v-for="(message, index) in messages" :key="index" class="flex gap-2">
            <!-- Avatar -->
            <div 
              :class="[
                'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5',
                message.role === 'user' 
                  ? 'bg-slate-200 dark:bg-slate-700' 
                  : 'bg-gradient-to-br from-purple-500 to-blue-600'
              ]"
            >
              <UserIcon v-if="message.role === 'user'" class="w-4 h-4 text-slate-600 dark:text-slate-300" />
              <SparklesIcon v-else class="w-4 h-4 text-white" />
            </div>

            <!-- Message Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-1.5 mb-0.5">
                <span class="text-xs font-semibold text-slate-900 dark:text-white">
                  {{ message.role === 'user' ? 'You' : 'AI' }}
                </span>
                <span class="text-[10px] text-slate-500 dark:text-slate-400">
                  {{ formatTime(message.timestamp) }}
                </span>
              </div>
              <div class="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                {{ message.content }}
              </div>
            </div>
          </div>

          <!-- Loading indicator -->
          <div v-if="isLoading" class="flex gap-2">
            <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
              <SparklesIcon class="w-4 h-4 text-white" />
            </div>
            <div class="flex-1">
              <div class="text-xs font-semibold text-slate-900 dark:text-white mb-0.5">AI</div>
              <div class="flex gap-1">
                <div class="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
                <div class="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
                <div class="w-2 h-2 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Input Area -->
        <div class="p-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
          <form @submit.prevent="handleSubmit" class="flex gap-2">
            <input
              v-model="inputMessage"
              type="text"
              placeholder="Ask me anything..."
              class="flex-1 px-3 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
              :disabled="isLoading"
            />
            <button
              type="submit"
              :disabled="!inputMessage.trim() || isLoading"
              class="px-3 py-2 bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-lg hover:from-purple-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex-shrink-0"
            >
              <PaperAirplaneIcon class="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import {
  SparklesIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  UserIcon,
  PaperAirplaneIcon,
} from '@heroicons/vue/24/outline'

const config = window.__PLATE_CONFIG__ || {}
const AI_AGENT_API_URL = config.AI_AGENT_API_URL || 'http://localhost:8082/api'

const isOpen = ref(false)
const isMinimized = ref(false)
const messages = ref([])
const inputMessage = ref('')
const isLoading = ref(false)
const sessionId = ref(null)
const messagesContainer = ref(null)

const suggestions = [
  'List all apps',
  'Show test projects',
  'What platforms exist?',
  'Show pipeline stats'
]

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const sendMessage = async (content) => {
  if (typeof content === 'string' && content.trim()) {
    inputMessage.value = content
    await handleSubmit()
  }
}

const handleSubmit = async () => {
  if (!inputMessage.value.trim() || isLoading.value) return

  const userMessage = {
    role: 'user',
    content: inputMessage.value,
    timestamp: Date.now()
  }

  messages.value.push(userMessage)
  const question = inputMessage.value
  inputMessage.value = ''
  
  await scrollToBottom()

  try {
    isLoading.value = true

    const response = await fetch(`${AI_AGENT_API_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: question,
        session_id: sessionId.value
      })
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    const data = await response.json()
    
    if (data.session_id) {
      sessionId.value = data.session_id
    }

    messages.value.push({
      role: 'assistant',
      content: data.response,
      timestamp: Date.now()
    })

    await scrollToBottom()
  } catch (error) {
    console.error('Error getting AI response:', error)
    messages.value.push({
      role: 'assistant',
      content: `I apologize, but I encountered an error. Please ensure the AI Agent service is running.\n\nError: ${error.message}`,
      timestamp: Date.now()
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-4px);
  }
}

.animate-bounce {
  animation: bounce 1s ease-in-out infinite;
}
</style>
