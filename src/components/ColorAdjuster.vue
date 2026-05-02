<template>
  <div class="w-full bg-white rounded-2xl shadow-md p-6">
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-semibold text-gray-800">颜色调整</h3>
      <div class="flex gap-2">
        <button
          class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
          :class="colorMode === 'rgb' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          @click="colorMode = 'rgb'"
        >
          RGB
        </button>
        <button
          class="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
          :class="colorMode === 'hsl' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          @click="colorMode = 'hsl'"
        >
          HSL
        </button>
      </div>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div v-for="(color, index) in gradient.colors" :key="index" class="space-y-4">
        <div class="flex items-center gap-4">
          <div 
            class="w-12 h-12 rounded-xl shadow-inner cursor-pointer"
            :style="{ backgroundColor: color.hex }"
            @click="showColorPicker(index)"
          />
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-700">颜色 {{ index + 1 }}</p>
            <p class="text-sm text-gray-500 font-mono">{{ color.hex }}</p>
          </div>
        </div>
        
        <div v-if="colorMode === 'rgb'" class="space-y-3">
          <div class="space-y-1">
            <div class="flex justify-between">
              <label class="text-xs font-medium text-gray-600">R</label>
              <span class="text-xs text-gray-500">{{ color.r }}</span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              :value="color.r"
              @input="updateColor(index, 'r', parseInt($event.target.value))"
              class="w-full h-2 bg-red-100 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>
          
          <div class="space-y-1">
            <div class="flex justify-between">
              <label class="text-xs font-medium text-gray-600">G</label>
              <span class="text-xs text-gray-500">{{ color.g }}</span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              :value="color.g"
              @input="updateColor(index, 'g', parseInt($event.target.value))"
              class="w-full h-2 bg-green-100 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
          </div>
          
          <div class="space-y-1">
            <div class="flex justify-between">
              <label class="text-xs font-medium text-gray-600">B</label>
              <span class="text-xs text-gray-500">{{ color.b }}</span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              :value="color.b"
              @input="updateColor(index, 'b', parseInt($event.target.value))"
              class="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>
        </div>
        
        <div v-else class="space-y-3">
          <div class="space-y-1">
            <div class="flex justify-between">
              <label class="text-xs font-medium text-gray-600">H (色相)</label>
              <span class="text-xs text-gray-500">{{ color.h }}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              :value="color.h"
              @input="updateColor(index, 'h', parseInt($event.target.value))"
              class="w-full h-2 rounded-lg appearance-none cursor-pointer"
              style="background: linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000); accent-color: #000;"
            />
          </div>
          
          <div class="space-y-1">
            <div class="flex justify-between">
              <label class="text-xs font-medium text-gray-600">S (饱和度)</label>
              <span class="text-xs text-gray-500">{{ color.s }}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              :value="color.s"
              @input="updateColor(index, 's', parseInt($event.target.value))"
              class="w-full h-2 rounded-lg appearance-none cursor-pointer accent-gray-800"
              :style="{ background: `linear-gradient(to right, #808080, ${color.hex})` }"
            />
          </div>
          
          <div class="space-y-1">
            <div class="flex justify-between">
              <label class="text-xs font-medium text-gray-600">L (亮度)</label>
              <span class="text-xs text-gray-500">{{ color.l }}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              :value="color.l"
              @input="updateColor(index, 'l', parseInt($event.target.value))"
              class="w-full h-2 rounded-lg appearance-none cursor-pointer accent-gray-800"
              style="background: linear-gradient(to right, #000000, #ffffff)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { rgbToHsl, hslToRgb, rgbToHex } from '../utils/colorUtils'

const props = defineProps({
  gradient: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:gradient'])

const colorMode = ref('rgb')

function updateColor(colorIndex, channel, value) {
  const newColors = [...props.gradient.colors]
  const color = { ...newColors[colorIndex] }
  
  if (colorMode.value === 'rgb') {
    color[channel] = value
    const hsl = rgbToHsl(color.r, color.g, color.b)
    color.h = hsl.h
    color.s = hsl.s
    color.l = hsl.l
    color.hex = rgbToHex(color.r, color.g, color.b)
  } else {
    color[channel] = value
    const rgb = hslToRgb(color.h, color.s, color.l)
    color.r = rgb.r
    color.g = rgb.g
    color.b = rgb.b
    color.hex = rgbToHex(color.r, color.g, color.b)
  }
  
  newColors[colorIndex] = color
  emit('update:gradient', { ...props.gradient, colors: newColors })
}

function showColorPicker(colorIndex) {
  const color = props.gradient.colors[colorIndex]
  const input = document.createElement('input')
  input.type = 'color'
  input.value = color.hex
  
  input.oninput = (e) => {
    const hex = e.target.value
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    const hsl = rgbToHsl(r, g, b)
    
    const newColors = [...props.gradient.colors]
    newColors[colorIndex] = {
      r, g, b,
      h: hsl.h,
      s: hsl.s,
      l: hsl.l,
      hex
    }
    
    emit('update:gradient', { ...props.gradient, colors: newColors })
  }
  
  input.click()
}
</script>
