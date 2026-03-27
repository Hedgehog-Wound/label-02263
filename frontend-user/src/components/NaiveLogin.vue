<template>
  <div>
    <n-form ref="formRef" :model="form" :rules="rules">
      <n-form-item path="username" label="账号">
        <n-input
          v-model:value="form.username"
          placeholder="请输入账号"
          :input-props="{ autocomplete: 'username' }"
          clearable
        >
          <template #prefix>
            <n-icon :size="16">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
              </svg>
            </n-icon>
          </template>
        </n-input>
      </n-form-item>
      <n-form-item path="password" label="密码">
        <n-input
          v-model:value="form.password"
          type="password"
          show-password-on="click"
          placeholder="请输入密码"
          :input-props="{ autocomplete: 'current-password' }"
        >
          <template #prefix>
            <n-icon :size="16">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/>
              </svg>
            </n-icon>
          </template>
        </n-input>
      </n-form-item>
      <n-button
        type="primary"
        block
        strong
        :loading="loading"
        :disabled="loading"
        @click="handleSubmit"
        style="height: 42px; border-radius: 8px; font-size: 15px;"
      >
        {{ loading ? '登录中...' : '登 录' }}
      </n-button>
    </n-form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useMessage, type FormInst, type FormRules } from 'naive-ui'
import { useLoginForm, VALIDATION, PASSWORD_PATTERN } from '@/composables/useLoginForm'
import { bindRipple, unbindRipple } from '@/utils/ripple'

const message = useMessage()
const { form, loading, submitLogin } = useLoginForm(message)
const formRef = ref<FormInst | null>(null)
const buttonRef = ref<HTMLElement | null>(null)

const rules: FormRules = {
  username: [
    { required: true, message: VALIDATION.username.requiredMsg, trigger: 'blur' },
    { min: VALIDATION.username.min, max: VALIDATION.username.max, message: VALIDATION.username.lengthMsg, trigger: 'blur' },
  ],
  password: [
    { required: true, message: VALIDATION.password.requiredMsg, trigger: 'blur' },
    { min: VALIDATION.password.min, max: VALIDATION.password.max, message: VALIDATION.password.lengthMsg, trigger: 'blur' },
    { pattern: PASSWORD_PATTERN, message: VALIDATION.password.patternMsg, trigger: 'blur' },
  ],
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
  } catch {
    return
  }
  await submitLogin()
}

onMounted(() => {
  // 为按钮添加涟漪效果
  const button = document.querySelector('.login-card .n-button--primary-type') as HTMLElement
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
