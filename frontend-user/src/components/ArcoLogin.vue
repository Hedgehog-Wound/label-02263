<template>
  <div>
    <a-form ref="formRef" :model="form" :rules="rules" layout="vertical">
      <a-form-item field="username" label="账号">
        <a-input
          v-model="form.username"
          placeholder="请输入账号"
          allow-clear
        >
          <template #prefix>
            <icon-user />
          </template>
        </a-input>
      </a-form-item>
      <a-form-item field="password" label="密码">
        <a-input-password
          v-model="form.password"
          placeholder="请输入密码"
        >
          <template #prefix>
            <icon-lock />
          </template>
        </a-input-password>
      </a-form-item>
      <a-button
        type="primary"
        long
        :loading="loading"
        :disabled="loading"
        @click="handleSubmit"
        style="height: 42px; border-radius: 8px; font-size: 15px;"
      >
        {{ loading ? '登录中...' : '登 录' }}
      </a-button>
    </a-form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Message } from '@arco-design/web-vue'
import { IconUser, IconLock } from '@arco-design/web-vue/es/icon'
import '@arco-design/web-vue/es/message/style/css.js'
import { useLoginForm, VALIDATION, PASSWORD_PATTERN } from '@/composables/useLoginForm'
import { bindRipple, unbindRipple } from '@/utils/ripple'

const { form, loading, submitLogin } = useLoginForm({
  success: (msg: string) => Message.success(msg),
  error: (msg: string) => Message.error(msg),
})
const formRef = ref<any>(null)
const buttonRef = ref<HTMLElement | null>(null)

const rules = {
  username: [
    { required: true, message: VALIDATION.username.requiredMsg },
    { minLength: VALIDATION.username.min, maxLength: VALIDATION.username.max, message: VALIDATION.username.lengthMsg },
  ],
  password: [
    { required: true, message: VALIDATION.password.requiredMsg },
    { minLength: VALIDATION.password.min, maxLength: VALIDATION.password.max, message: VALIDATION.password.lengthMsg },
    { match: PASSWORD_PATTERN, message: VALIDATION.password.patternMsg },
  ],
}

async function handleSubmit() {
  const errors = await formRef.value?.validate()
  if (errors) return
  await submitLogin()
}

onMounted(() => {
  // 为按钮添加涟漪效果
  const button = document.querySelector('.login-card .arco-btn-primary') as HTMLElement
  if (button) {
    buttonRef.value = button
    bindRipple(button)
  }
})

onUnmounted(() => {
  if (buttonRef.value) {
    unbindRipple(buttonRef.value)
  }
})
</script>
