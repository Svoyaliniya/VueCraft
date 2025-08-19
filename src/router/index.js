import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/Home.vue'
import Editor from '@/components/Editor.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '', redirect: 'home'},
    { path: '/editor', name: 'editor', component: Editor},
    { path: '/home', name: 'home', component: Home}
  ],
})

export default router
