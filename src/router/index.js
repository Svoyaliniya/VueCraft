import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/Login.vue'
import ResetPassword from '@/ResetPassword.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/editor', name: 'editor', component: () => import('@/components/Grapes.vue')},
    { path: '/login', name: 'login', component: Login},
    { path: '/reset-password', name: 'reset-password', component: ResetPassword}
  ],
})

export default router
