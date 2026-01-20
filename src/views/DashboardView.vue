<template>
  <div class="page-container">
    <!-- Welcome Banner -->
    <div class="glass-panel p-8 mb-8 relative overflow-hidden">
      <!-- Decorative gradient -->
      <div class="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
      
      <div class="relative">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h1 class="text-4xl font-bold text-gradient mb-3">
              Welcome to Plate Platform
            </h1>
            <p class="text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
              Your comprehensive platform engineering solution for managing infrastructure, 
              CI/CD pipelines, test automation, and application workloads.
            </p>
          </div>
          <div class="hidden lg:flex items-center gap-2">
            <span class="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
            <span class="text-sm font-medium text-gray-600 dark:text-gray-400">All Systems Operational</span>
          </div>
        </div>

        <!-- Stats Row -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div class="bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl rounded-xl p-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <ServerIcon class="w-6 h-6 text-white" />
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">12</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">Clusters</p>
              </div>
            </div>
          </div>

          <div class="bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl rounded-xl p-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <RocketLaunchIcon class="w-6 h-6 text-white" />
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">47</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">Active Flows</p>
              </div>
            </div>
          </div>

          <div class="bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl rounded-xl p-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <BeakerIcon class="w-6 h-6 text-white" />
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">89%</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">Test Pass</p>
              </div>
            </div>
          </div>

          <div class="bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl rounded-xl p-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
                <CubeIcon class="w-6 h-6 text-white" />
              </div>
              <div>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">234</p>
                <p class="text-xs text-gray-600 dark:text-gray-400">Workloads</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <!-- Service Cards Column (2 columns) -->
      <div class="lg:col-span-2">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Platform Services</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Infrastructure Card -->
          <div class="card-interactive group" @click="navigate('/infrastructure')">
            <div class="flex items-start gap-4">
              <div class="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300 transform group-hover:rotate-3 group-hover:scale-105 flex-shrink-0">
                <ServerIcon class="w-8 h-8 text-white" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white">Infrastructure</h3>
                  <span class="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                    <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                    Healthy
                  </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">Manage clusters & resources</p>
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500 dark:text-gray-500">12 clusters • 145 nodes</span>
                  <ArrowRightIcon class="w-4 h-4 text-blue-600 dark:text-blue-400 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          <!-- Flows Card -->
          <div class="card-interactive group" @click="navigate('/flows')">
            <div class="flex items-start gap-4">
              <div class="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300 transform group-hover:rotate-3 group-hover:scale-105 flex-shrink-0">
                <RocketLaunchIcon class="w-8 h-8 text-white" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white">Flows</h3>
                  <span class="flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400">
                    <span class="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                    Running
                  </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">CI/CD & deployments</p>
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500 dark:text-gray-500">47 active • 3 queued</span>
                  <ArrowRightIcon class="w-4 h-4 text-purple-600 dark:text-purple-400 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          <!-- Assure Card -->
          <div class="card-interactive group" @click="navigate('/assure')">
            <div class="flex items-start gap-4">
              <div class="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-green-500/50 transition-all duration-300 transform group-hover:rotate-3 group-hover:scale-105 flex-shrink-0">
                <BeakerIcon class="w-8 h-8 text-white" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white">Assure</h3>
                  <span class="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                    <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                    Passing
                  </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">Test automation & QA</p>
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500 dark:text-gray-500">1,234 tests • 89% pass</span>
                  <ArrowRightIcon class="w-4 h-4 text-green-600 dark:text-green-400 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          <!-- Workloads Card -->
          <div class="card-interactive group" @click="navigate('/workloads')">
            <div class="flex items-start gap-4">
              <div class="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-orange-500/50 transition-all duration-300 transform group-hover:rotate-3 group-hover:scale-105 flex-shrink-0">
                <CubeIcon class="w-8 h-8 text-white" />
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between mb-2">
                  <h3 class="text-lg font-bold text-gray-900 dark:text-white">Workloads</h3>
                  <span class="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                    <span class="w-2 h-2 bg-green-500 rounded-full"></span>
                    Stable
                  </span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">Apps & deployments</p>
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500 dark:text-gray-500">234 apps • 98% uptime</span>
                  <ArrowRightIcon class="w-4 h-4 text-orange-600 dark:text-orange-400 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity Column -->
      <div class="lg:col-span-1">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h2>
        <div class="card space-y-4">
          <div class="flex items-start gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div class="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <CheckCircleIcon class="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 dark:text-white">Deployment Successful</p>
              <p class="text-xs text-gray-600 dark:text-gray-400 truncate">app-frontend-v2.3.1</p>
              <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">2 minutes ago</p>
            </div>
          </div>

          <div class="flex items-start gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <ServerIcon class="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 dark:text-white">Cluster Scaled</p>
              <p class="text-xs text-gray-600 dark:text-gray-400 truncate">prod-cluster-1: 5 → 8 nodes</p>
              <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">15 minutes ago</p>
            </div>
          </div>

          <div class="flex items-start gap-3 pb-4 border-b border-gray-200 dark:border-gray-700">
            <div class="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <RocketLaunchIcon class="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 dark:text-white">Pipeline Started</p>
              <p class="text-xs text-gray-600 dark:text-gray-400 truncate">backend-api build #234</p>
              <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">1 hour ago</p>
            </div>
          </div>

          <div class="flex items-start gap-3">
            <div class="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <BeakerIcon class="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 dark:text-white">Tests Passed</p>
              <p class="text-xs text-gray-600 dark:text-gray-400 truncate">Integration suite: 234/234</p>
              <p class="text-xs text-gray-500 dark:text-gray-500 mt-1">2 hours ago</p>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mt-6 mb-4">Quick Actions</h2>
        <div class="grid grid-cols-1 gap-3">
          <button class="card hover:shadow-xl transition-all duration-200 text-left group">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <PlusIcon class="w-5 h-5 text-white" />
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">Deploy Workload</p>
              </div>
              <ArrowRightIcon class="w-4 h-4 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transform group-hover:translate-x-1 transition-all" />
            </div>
          </button>

          <button class="card hover:shadow-xl transition-all duration-200 text-left group">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <PlayIcon class="w-5 h-5 text-white" />
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">Run Pipeline</p>
              </div>
              <ArrowRightIcon class="w-4 h-4 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transform group-hover:translate-x-1 transition-all" />
            </div>
          </button>

          <button class="card hover:shadow-xl transition-all duration-200 text-left group">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <DocumentTextIcon class="w-5 h-5 text-white" />
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-900 dark:text-white">View Logs</p>
              </div>
              <ArrowRightIcon class="w-4 h-4 text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transform group-hover:translate-x-1 transition-all" />
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Features Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="card">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <CubeTransparentIcon class="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h4 class="font-bold text-gray-900 dark:text-white mb-2">Micro Frontend Architecture</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Independently deployable modules with Module Federation for scalable development</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <SparklesIcon class="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h4 class="font-bold text-gray-900 dark:text-white mb-2">Modern Tech Stack</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Built with Vue 3, Vite, and Tailwind CSS for exceptional developer experience</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <ShieldCheckIcon class="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h4 class="font-bold text-gray-900 dark:text-white mb-2">Secure Authentication</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">OIDC with Authentik integration for enterprise-grade security</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <CloudIcon class="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h4 class="font-bold text-gray-900 dark:text-white mb-2">Kubernetes Ready</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400">Runtime configuration support for cloud-native deployments</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  ServerIcon,
  RocketLaunchIcon,
  BeakerIcon,
  CubeIcon,
  CubeTransparentIcon,
  SparklesIcon,
  ShieldCheckIcon,
  CloudIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  PlusIcon,
  PlayIcon,
  DocumentTextIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()

function navigate(path) {
  router.push(path)
}
</script>
