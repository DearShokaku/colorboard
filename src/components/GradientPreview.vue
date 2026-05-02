<template>
  <div class="w-full">
    <div 
      class="w-full h-64 md:h-80 rounded-2xl shadow-lg flex items-center justify-center transition-all duration-300"
      :style="{ background: gradientCss }"
    >
      <div class="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
        <span class="text-white font-medium text-lg" :style="{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }">
          {{ gradient.type === 'linear' ? '线性渐变' : '径向渐变' }}
        </span>
      </div>
    </div>
    
    <div class="mt-4 flex gap-2">
      <button
        class="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200"
        :class="gradient.type === 'linear' ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
        @click="$emit('update:gradient', { ...gradient, type: 'linear' })"
      >
        线性渐变
      </button>
      <button
        class="flex-1 py-3 px-4 rounded-xl font-medium transition-all duration-200"
        :class="gradient.type === 'radial' ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
        @click="$emit('update:gradient', { ...gradient, type: 'radial' })"
      >
        径向渐变
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { generateGradientCss } from '../utils/colorUtils'

const props = defineProps({
  gradient: {
    type: Object,
    required: true
  }
})

defineEmits(['update:gradient'])

const gradientCss = computed(() => generateGradientCss(props.gradient))
</script>
