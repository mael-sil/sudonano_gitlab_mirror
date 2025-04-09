import { createRouter, createWebHistory } from 'vue-router'


import Authentification from '../pages/Authentification.vue'

const routes = [
  { path: '/authentification', component: Authentification }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router