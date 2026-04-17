<template>
  <div class="h-full flex flex-col">
    <!-- AI Agent Container -->
    <div class="flex-1 flex flex-col max-w-5xl mx-auto w-full px-4 py-6">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <SparklesIcon class="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 class="text-2xl font-bold text-slate-900 dark:text-white">AI Agent</h1>
            <p class="text-sm text-slate-600 dark:text-slate-400">Ask questions about your platform</p>
          </div>
        </div>
      </div>

      <!-- Chat Messages -->
      <div 
        ref="messagesContainer"
        class="flex-1 overflow-y-auto mb-4 space-y-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6"
      >
        <!-- Welcome Message -->
        <div v-if="messages.length === 0" class="text-center py-12">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
            <SparklesIcon class="w-8 h-8 text-white" />
          </div>
          <h3 class="text-lg font-semibold text-slate-900 dark:text-white mb-2">Welcome to Plate AI Agent</h3>
          <p class="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
            Ask me anything about your infrastructure, workloads, pipelines, or tests.
          </p>
          
          <!-- Suggested Questions -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
            <button
              v-for="suggestion in suggestions"
              :key="suggestion"
              @click="sendMessage(suggestion)"
              class="p-4 text-left rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all group"
            >
              <div class="flex items-start gap-3">
                <ChatBubbleLeftIcon class="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex-shrink-0 mt-0.5" />
                <span class="text-sm text-slate-700 dark:text-slate-300">{{ suggestion }}</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Chat Messages -->
        <div v-for="(message, index) in messages" :key="index" class="flex gap-3">
          <!-- Avatar -->
          <div 
            :class="[
              'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
              message.role === 'user' 
                ? 'bg-slate-200 dark:bg-slate-700' 
                : 'bg-gradient-to-br from-purple-500 to-blue-600'
            ]"
          >
            <UserIcon v-if="message.role === 'user'" class="w-5 h-5 text-slate-600 dark:text-slate-300" />
            <SparklesIcon v-else class="w-5 h-5 text-white" />
          </div>

          <!-- Message Content -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <span class="text-sm font-semibold text-slate-900 dark:text-white">
                {{ message.role === 'user' ? 'You' : 'AI Agent' }}
              </span>
              <span class="text-xs text-slate-500 dark:text-slate-400">
                {{ formatTime(message.timestamp) }}
              </span>
            </div>
            <div 
              :class="[
                'text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap',
                message.role === 'assistant' && 'prose dark:prose-invert max-w-none'
              ]"
            >
              {{ message.content }}
            </div>
          </div>
        </div>

        <!-- Loading Indicator -->
        <div v-if="isLoading" class="flex gap-3">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
            <SparklesIcon class="w-5 h-5 text-white animate-pulse" />
          </div>
          <div class="flex-1">
            <div class="text-sm font-semibold text-slate-900 dark:text-white mb-1">AI Agent</div>
            <div class="flex items-center gap-2">
              <div class="flex gap-1">
                <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
                <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
                <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
              </div>
              <span class="text-xs text-slate-500 dark:text-slate-400">Thinking...</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Input Area -->
      <div class="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
        <form @submit.prevent="handleSubmit" class="flex gap-3">
          <input
            v-model="inputMessage"
            type="text"
            placeholder="Ask me anything about your platform..."
            class="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400"
            :disabled="isLoading"
          />
          <button
            type="submit"
            :disabled="!inputMessage.trim() || isLoading"
            class="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-lg font-medium transition-colors disabled:cursor-not-allowed flex items-center gap-2"
          >
            <PaperAirplaneIcon class="w-5 h-5" />
            <span>Send</span>
          </button>
        </form>
        <div class="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Powered by Plate AI • Gemini & GPT-4 • Connected to all services
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import {
  SparklesIcon,
  ChatBubbleLeftIcon,
  UserIcon,
  PaperAirplaneIcon
} from '@heroicons/vue/24/outline'

const config = window.__PLATE_CONFIG__ || {}
const AI_AGENT_API_URL = config.AI_AGENT_API_URL || 'http://localhost:8082/api'

const messages = ref([])
const inputMessage = ref('')
const isLoading = ref(false)
const messagesContainer = ref(null)
const sessionId = ref(null)

const suggestions = [
  'Show me all test projects from Assure',
  'What platforms are configured in Origin?',
  'List all the workloads',
  'Show me pipeline statistics'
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

    // Call the real AI Agent API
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
    
    // Store session ID for conversation continuity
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
      content: `I apologize, but I encountered an error connecting to the AI Agent service. Please ensure the service is running on ${AI_AGENT_API_URL}.\n\nError: ${error.message}`,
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
