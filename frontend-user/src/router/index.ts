import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/naive',
      name: 'NaiveLogin',
      component: () => import('@/views/NaiveLoginPage.vue'),
    },
    {
      path: '/arco',
      name: 'ArcoLogin',
      component: () => import('@/views/ArcoLoginPage.vue'),
    },
    {
      path: '/varlet',
      name: 'VarletLogin',
      component: () => import('@/views/VarletLoginPage.vue'),
    },
  ],
})

export default router
