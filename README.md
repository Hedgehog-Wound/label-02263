# 多 UI 框架登录页项目

## How to Run

### Docker 启动

```bash
docker-compose up --build -d
# 访问 http://localhost:8081
```

### 本地开发运行

```bash
cd frontend-user
npm install
npm run dev
# 访问 http://localhost:8080
```

## Services

| 服务 | 端口 | 说明 |
|------|------|------|
| frontend-user | 8080 | 本地开发（Vite dev server） |
| frontend-user | 8081 | Docker 部署（Nginx） |


## 测试账号

> 本项目使用前端 Mock 模拟登录接口（`mockLogin`），无需后端服务。输入以下测试账号即可体验登录成功/失败的完整流程。

| 账号 | 密码 | 说明 |
|------|------|------|
| admin | admin123 | 管理员账号 |
| user | user123 | 普通用户 |

其他任意账号密码组合将返回"账号或密码错误"提示。


## 题目内容

算了，就安装Naive UI、Arco Design Vue、VARLET，然后用他们各个ui写一个登录页，用相同的特效、样式等去写。

### 技术栈

- Vue 3 + TypeScript + Vite + Vue Router
- Naive UI - 登录页 `/naive`
- Arco Design Vue - 登录页 `/arco`
- VARLET - 登录页 `/varlet`

### 功能特性

- 三个独立的登录页面，各用一套 UI 框架实现
- 统一的视觉风格（渐变背景、毛玻璃卡片、粒子动画）
- 表单验证（非空 + 长度校验）
- 按钮 Loading 状态
- 登录成功/失败 Toast 提示
- 响应式布局适配
- 首页导航选择 UI 框架

### 交互优化

- 🎨 首页卡片悬浮动画（上浮效果 + 动态阴影 + 光效扫过）
- 💧 登录按钮涟漪效果（点击时水波纹扩散动画）
- ✨ 渐变按钮样式（统一的紫色渐变主题）
- 🎯 输入框聚焦效果（边框高亮 + 阴影）
- 🌈 每个 UI 框架独特的主题色阴影

## 项目目录

```
├── README.md                         # 项目说明文档
├── docker-compose.yml                # Docker Compose 编排
├── .gitignore                        # Git 忽略规则
└── frontend-user/                    # 前端项目
    ├── Dockerfile                    # Docker 构建文件（多阶段，跨平台）
    ├── nginx.conf                    # Nginx 配置
    ├── index.html                    # HTML 入口
    ├── package.json                  # 依赖管理
    ├── tsconfig.json                 # TypeScript 配置
    ├── vite.config.ts                # Vite 配置（按需引入）
    ├── env.d.ts                      # 类型声明
    ├── auto-imports.d.ts             # 自动导入类型声明（自动生成）
    ├── components.d.ts               # 组件类型声明（自动生成）
    └── src/
        ├── main.ts                   # 入口文件
        ├── App.vue                   # 根组件（router-view）
        ├── router/
        │   └── index.ts              # 路由定义
        ├── composables/
        │   └── useLoginForm.ts       # 公共登录逻辑（表单提交 + 通知）
        ├── components/
        │   ├── LoginLayout.vue       # 登录页公共布局（粒子背景 + 卡片）
        │   ├── NaiveLogin.vue        # Naive UI 登录表单
        │   ├── ArcoLogin.vue         # Arco Design 登录表单
        │   └── VarletLogin.vue       # VARLET 登录表单
        ├── views/
        │   ├── Home.vue              # 首页（框架选择导航）
        │   ├── NaiveLoginPage.vue    # Naive UI 登录页
        │   ├── ArcoLoginPage.vue     # Arco Design 登录页
        │   └── VarletLoginPage.vue   # VARLET 登录页
        ├── styles/
        │   ├── global.css            # 全局样式 & CSS 变量
        │   └── login.css             # 登录页样式 & UI 库覆盖
        └── utils/
            ├── auth.ts               # Mock 模拟登录接口
            ├── particles.ts          # 粒子动画
            └── ripple.ts             # 按钮涟漪效果
```

### 已完成优化

- ✅ 首页卡片悬浮动画（立体感 + 光效）
- ✅ 登录按钮涟漪效果（水波纹扩散）


## 浏览器兼容性

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- 移动端浏览器全面支持
