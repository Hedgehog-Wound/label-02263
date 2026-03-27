export interface LoginForm {
  username: string
  password: string
}

export interface LoginResult {
  success: boolean
  message: string
}

const TEST_ACCOUNTS = [
  { username: 'admin', password: 'Admin@123' },
  { username: 'user', password: 'User@123' },
]

export function mockLogin(form: LoginForm): Promise<LoginResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const matched = TEST_ACCOUNTS.find(
        (a) => a.username === form.username && a.password === form.password
      )
      if (matched) {
        resolve({ success: true, message: '登录成功，欢迎回来！' })
      } else {
        resolve({ success: false, message: '账号或密码错误，请重试' })
      }
    }, 1200)
  })
}
