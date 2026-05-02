<template>
  <div class="w-full bg-white rounded-2xl shadow-md p-6">
    <h3 class="text-lg font-semibold text-gray-800 mb-6">渐变方向</h3>
    
    <div v-if="gradient.type === 'linear'" class="space-y-6">
      <div>
        <p class="text-sm font-medium text-gray-600 mb-3">预设方向</p>
        <div class="grid grid-cols-4 gap-2">
          <button
            v-for="preset in presets"
            :key="preset.angle"
            class="p-3 rounded-xl transition-all duration-200 flex flex-col items-center gap-1"
            :class="gradient.angle === preset.angle ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
            @click="updateAngle(preset.angle)"
          >
            <svg class="w-5 h-5" :style="{ transform: `rotate(${preset.iconAngle}deg)` }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
            <span class="text-xs">{{ preset.label }}</span>
          </button>
        </div>
      </div>
      
      <div>
        <div class="flex justify-between mb-2">
          <p class="text-sm font-medium text-gray-600">角度调整</p>
          <span class="text-sm text-gray-500 font-mono">{{ gradient.angle }}°</span>
        </div>
        <input
          type="range"
          min="0"
          max="360"
          :value="gradient.angle"
          @input="updateAngle(parseInt($event.target.value))"
          class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
        />
      </div>
    </div>
    
    <div v-else class="text-center py-8">
      <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-gray-100 to-white" />
      </div>
      <p class="text-gray-500 text-sm">径向渐变不支持方向调整</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  gradient: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:gradient'])

const presets = [
  { label: '上', angle: 0, iconAngle: 0 },
  { label: '右上', angle: 45, iconAngle: 315 },
  { label: '右', angle: 90, iconAngle: 270 },
  { label: '右下', angle: 135, iconAngle: 225 },
  { label: '下', angle: 180, iconAngle: 180 },
  { label: '左下', angle: 225, iconAngle: 135 },
  { label: '左', angle: 270, iconAngle: 90 },
  { label: '左上', angle: 315, iconAngle: 45 },
]

function updateAngle(angle) {
  emit('update:gradient', { ...props.gradient, angle })
}
</script>
