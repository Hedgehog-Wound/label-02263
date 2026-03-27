import { ref, reactive } from 'vue'
import { mockLogin, type LoginForm } from '@/utils/auth'

/** 统一验证规则常量 */
export const VALIDATION = {
  username: { required: true, min: 3, max: 20, requiredMsg: '请输入账号', lengthMsg: '账号长度 3-20 个字符' },
  password: { required: true, min: 8, max: 30, requiredMsg: '请输入密码', lengthMsg: '密码长度 8-30 个字符', patternMsg: '密码必须包含大小写字母及特殊字符' },
}

export const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).+$/

export function validatePassword(password: string): { valid: boolean; message?: string } {
  if (!password) {
    return { valid: false, message: VALIDATION.password.requiredMsg }
  }
  if (password.length < VALIDATION.password.min || password.length > VALIDATION.password.max) {
    return { valid: false, message: VALIDATION.password.lengthMsg }
  }
  if (!PASSWORD_PATTERN.test(password)) {
    return { valid: false, message: VALIDATION.password.patternMsg }
  }
  return { valid: true }
}

export function useLoginForm(
  notify: { success: (msg: string) => void; error: (msg: string) => void }
) {
  const loading = ref(false)
  const form = reactive<LoginForm>({ username: '', password: '' })

  async function submitLogin() {
    if (!form.username || !form.password) {
      notify.error('请输入账号和密码')
      return
    }
    loading.value = true
    console.log('[Login] 开始登录', { username: form.username })
    try {
      const result = await mockLogin(form)
      if (result.success) {
        console.log('[Login] 登录成功')
        notify.success(result.message)
      } else {
        console.log('[Login] 登录失败', result.message)
        notify.error(result.message)
      }
    } catch (error) {
      console.error('[Login] 登录异常', error)
      notify.error('网络异常，请稍后重试')
    } finally {
      loading.value = false
    }
  }

  return { form, loading, submitLogin }
}
