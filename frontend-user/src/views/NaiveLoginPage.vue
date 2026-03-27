<template>
  <n-message-provider>
    <LoginLayout subtitle="Naive UI 登录">
      <NaiveLogin />
    </LoginLayout>
  </n-message-provider>
</template>

<script setup lang="ts">
import LoginLayout from '@/components/LoginLayout.vue'
import NaiveLogin from '@/components/NaiveLogin.vue'
import '@/styles/login.css'
</script>
