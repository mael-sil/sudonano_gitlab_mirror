import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Authentification from '../pages/Authentification.vue'
import Dashboard from '../pages/Dashboard.vue'
import Game from '../pages/Game.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/authentification', component: Authentification },

  // Avec l'authentification activé
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/game', component: Game, meta: { requiresAuth: true } },

  // Sans l'authentification activé
//  { path: '/dashboard', component: Dashboard },
//  { path: '/game', component: Game },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (!token) {
      next('/authentification')
    } else {
      fetch('https://localhost:3000/auth/verify-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}}`,
        },
      })
        .then(function (response) {
          if (response.ok) {
            return response.json()
          } else {
            console.log(response.status)
            throw new Error('Err ' + response.status)
          }
        })
        .then(function (data) {
          console.log('Token is valid:', data)
          next()
        })
        .catch(function (error) {
          console.log('Error verifying token:', error)
          next('/authentification')
        })
    }
  } else {
    next()
  }




})

export default router
