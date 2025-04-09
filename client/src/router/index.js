import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Dashboard from '../pages/Dashboard.vue'
import Authentification from '../pages/Authentification.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/authentification', component: Authentification },
  { path: '/dashboard', component: Dashboard }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router