<template>
  <div class="login-container">
    <canvas ref="canvasRef" class="particles-canvas"></canvas>
    <div class="login-card home-card">
      <div class="login-header">
        <h2>多 UI 框架登录演示</h2>
        <p>选择一个 UI 框架体验登录页</p>
      </div>
      <div class="nav-list">
        <router-link to="/naive" class="nav-item naive">
          <span class="nav-label">Naive UI</span>
          <span class="nav-arrow">→</span>
        </router-link>
        <router-link to="/arco" class="nav-item arco">
          <span class="nav-label">Arco Design Vue</span>
          <span class="nav-arrow">→</span>
        </router-link>
        <router-link to="/varlet" class="nav-item varlet">
          <span class="nav-label">VARLET</span>
          <span class="nav-arrow">→</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { initParticles } from '@/utils/particles'
import '@/styles/login.css'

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
