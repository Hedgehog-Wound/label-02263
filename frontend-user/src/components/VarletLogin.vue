<template>
  <div>
    <var-form ref="formRef">
      <div class="form-group">
        <label class="form-label">账号</label>
        <var-input
          v-model="form.username"
          placeholder="请输入账号"
          clearable
          :rules="usernameRules"
        >
          <template #prepend-icon>
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style="opacity: 0.5; margin-right: 8px;">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
            </svg>
          </template>
        </var-input>
      </div>
      <div class="form-group">
        <label class="form-label">密码</label>
        <var-input
          v-model="form.password"
          type="password"
          placeholder="请输入密码"
          :rules="passwordRules"
        >
          <template #prepend-icon>
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style="opacity: 0.5; margin-right: 8px;">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/>
            </svg>
          </template>
        </var-input>
      </div>
      <var-button
        type="primary"
        block
        :loading="loading"
        :disabled="loading"
        @click="handleSubmit"
        style="height: 42px; border-radius: 8px; font-size: 15px;"
      >
        {{ loading ? '登录中...' : '登 录' }}
      </var-button>
    </var-form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Snackbar } from '@varlet/ui'
import '@varlet/ui/es/snackbar/style/index.mjs'
import { useLoginForm, VALIDATION, PASSWORD_PATTERN } from '@/composables/useLoginForm'
import { bindRipple, unbindRipple } from '@/utils/ripple'

const { form, loading, submitLogin } = useLoginForm({
  success: (msg: string) => Snackbar.success(msg),
  error: (msg: string) => Snackbar.error(msg),
})
const formRef = ref<any>(null)
const buttonRef = ref<HTMLElement | null>(null)

const usernameRules = [
  (v: string) => !!v || VALIDATION.username.requiredMsg,
  (v: string) => (v.length >= VALIDATION.username.min && v.length <= VALIDATION.username.max) || VALIDATION.username.lengthMsg,
]

const passwordRules = [
  (v: string) => !!v || VALIDATION.password.requiredMsg,
  (v: string) => (v.length >= VALIDATION.password.min && v.length <= VALIDATION.password.max) || VALIDATION.password.lengthMsg,
  (v: string) => PASSWORD_PATTERN.test(v) || VALIDATION.password.patternMsg,
]

async function handleSubmit() {
  const valid = await formRef.value?.validate()
  if (!valid) return
  await submitLogin()
}

onMounted(() => {
  // 为按钮添加涟漪效果
  const button = document.querySelector('.login-card .var-button--primary') as HTMLElement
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
