<template>
  <div class="w-full bg-white rounded-2xl shadow-md p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-800">历史记录</h3>
      <button
        v-if="history.length > 0"
        @click="$emit('clear')"
        class="text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        清空
      </button>
    </div>
    
    <div v-if="history.length === 0" class="text-center py-8">
      <svg class="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p class="text-gray-500 text-sm">暂无历史记录</p>
      <p class="text-gray-400 text-xs mt-1">生成的渐变色将保存在这里</p>
    </div>
    
    <div v-else class="space-y-3">
      <div
        v-for="(item, index) in history"
        :key="item.timestamp"
        class="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group"
        @click="$emit('select', item)"
      >
        <div 
          class="w-14 h-14 rounded-xl shadow-sm flex-shrink-0"
          :style="{ background: getItemCss(item) }"
        />
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-xs font-medium px-2 py-0.5 rounded-full" :class="item.type === 'linear' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'">
              {{ item.type === 'linear' ? '线性' : '径向' }}
            </span>
            <span v-if="item.type === 'linear'" class="text-xs text-gray-400">{{ item.angle }}°</span>
          </div>
          <div class="flex gap-1 flex-wrap">
            <span 
              v-for="color in item.colors" 
              :key="color.hex"
              class="text-xs font-mono text-gray-500"
            >
              {{ color.hex }}
            </span>
          </div>
        </div>
        <div class="opacity-0 group-hover:opacity-100 transition-opacity">
          <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { generateGradientCss } from '../utils/colorUtils'

defineProps({
  history: {
    type: Array,
    default: () => []
  }
})

defineEmits(['select', 'clear'])

function getItemCss(item) {
  return generateGradientCss(item)
}
</script>
