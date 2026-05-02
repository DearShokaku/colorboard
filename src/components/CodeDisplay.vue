<template>
  <div class="w-full bg-white rounded-2xl shadow-md p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-800">CSS 代码</h3>
      <button
        @click="copyCode"
        class="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 text-sm font-medium"
      >
        <svg v-if="!copied" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        <span>{{ copied ? '已复制!' : '复制代码' }}</span>
      </button>
    </div>
    
    <div class="bg-gray-900 rounded-xl p-4 overflow-x-auto">
      <pre class="text-sm text-gray-300 font-mono leading-relaxed"><code><span class="text-purple-400">background</span>: <span class="text-green-400">{{ cssCode }}</span>;</code></pre>
    </div>
    
    <div class="mt-4 flex flex-wrap gap-2">
      <button
        v-for="(color, index) in gradient.colors"
        :key="index"
        @click="copyColorHex(color.hex)"
        class="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200 cursor-pointer text-sm"
      >
        <div 
          class="w-5 h-5 rounded-md shadow-inner"
          :style="{ backgroundColor: color.hex }"
        />
        <span class="font-mono text-gray-700">{{ color.hex }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { generateGradientCss } from '../utils/colorUtils'

const props = defineProps({
  gradient: {
    type: Object,
    required: true
  }
})

const copied = ref(false)

const cssCode = computed(() => generateGradientCss(props.gradient))

async function copyCode() {
  try {
    await navigator.clipboard.writeText(`background: ${cssCode.value};`)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (error) {
    console.error('Failed to copy:', error)
  }
}

async function copyColorHex(hex) {
  try {
    await navigator.clipboard.writeText(hex)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (error) {
    console.error('Failed to copy:', error)
  }
}
</script>
