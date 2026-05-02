<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow-sm sticky top-0 z-10">
      <div class="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-800">ColorBoard</h1>
            <p class="text-xs text-gray-500">渐变色调色板生成器</p>
          </div>
        </div>
        <button
          @click="generateRandom"
          class="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          随机生成
        </button>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 space-y-6">
          <GradientPreview 
            :gradient="currentGradient" 
            @update:gradient="updateGradient"
          />
          
          <ColorAdjuster 
            :gradient="currentGradient" 
            @update:gradient="updateGradient"
          />
          
          <CodeDisplay :gradient="currentGradient" />
        </div>
        
        <div class="space-y-6">
          <DirectionControl 
            :gradient="currentGradient" 
            @update:gradient="updateGradient"
          />
          
          <HistoryPanel 
            :history="history"
            @select="applyHistory"
            @clear="clearHistory"
          />
        </div>
      </div>
    </main>

    <footer class="border-t border-gray-200 mt-16">
      <div class="max-w-7xl mx-auto px-4 py-6 text-center">
        <p class="text-sm text-gray-500">ColorBoard - 纯前端离线渐变色调色板生成工具</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import GradientPreview from './components/GradientPreview.vue'
import ColorAdjuster from './components/ColorAdjuster.vue'
import DirectionControl from './components/DirectionControl.vue'
import CodeDisplay from './components/CodeDisplay.vue'
import HistoryPanel from './components/HistoryPanel.vue'
import { generateRandomGradient } from './utils/colorUtils'
import { loadHistory, addToHistory, clearHistory as clearHistoryStorage } from './utils/historyUtils'

const currentGradient = ref(generateRandomGradient())
const history = ref(loadHistory())
let isFirstLoad = true
let debounceTimer = null
const DEBOUNCE_DELAY = 800

function debouncedAddToHistory() {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
  }
  debounceTimer = setTimeout(() => {
    history.value = addToHistory(currentGradient.value, history.value)
    debounceTimer = null
  }, DEBOUNCE_DELAY)
}

function immediateAddToHistory() {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
    debounceTimer = null
  }
  history.value = addToHistory(currentGradient.value, history.value)
}

function generateRandom() {
  currentGradient.value = generateRandomGradient()
  if (!isFirstLoad) {
    immediateAddToHistory()
  }
}

function updateGradient(newGradient) {
  currentGradient.value = newGradient
}

function applyHistory(item) {
  if (debounceTimer) {
    clearTimeout(debounceTimer)
    debounceTimer = null
  }
  const { timestamp, ...gradientData } = item
  currentGradient.value = gradientData
}

function clearHistory() {
  history.value = clearHistoryStorage()
}

watch(
  () => currentGradient.value,
  () => {
    if (!isFirstLoad) {
      debouncedAddToHistory()
    }
    isFirstLoad = false
  },
  { deep: true }
)
</script>
