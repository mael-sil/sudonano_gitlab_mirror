import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Authentification from '../pages/Authentification.vue'
import Dashboard from '../pages/Dashboard.vue'
import Game from '../pages/Game.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/authentification', component: Authentification },
  {path: '/dashboard', component: Dashboard },
  {path: '/game', component: Game},

]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
