<template>
  <div class="login-container">
    <canvas ref="canvasRef" class="particles-canvas"></canvas>
    <div class="login-card">
      <div class="login-header">
        <h2>欢迎登录</h2>
        <p>{{ subtitle }}</p>
      </div>
      <div class="form-content">
        <slot />
      </div>
      <div class="login-footer">
        <router-link to="/" class="back-link">← 返回选择</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { initParticles } from '@/utils/particles'

defineProps<{ subtitle: string }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let cleanupParticles: (() => void) | null = null

onMounted(() => {
  if (canvasRef.value) {
    cleanupParticles = initParticles(canvasRef.value)
  }
})

onUnmounted(() => {
  cleanupParticles?.()
})
</script>
