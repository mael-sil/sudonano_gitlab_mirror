import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Authentification from '../pages/Authentification.vue'
import Dashboard from '../pages/Dashboard.vue'
import Game from '../pages/Game.vue'
import { loadSalonFromLocalStorage } from '../../utils/loadSalonFromLocalStorage'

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
          Authorization: `Bearer ${token}`,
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

          const salon = loadSalonFromLocalStorage()

          if (salon && salon.gameLaunchState === true && to.path !== '/game') {
            next('/game')
          } else if (
            salon &&
            salon.codeSalon !== -1 &&
            to.path !== '/dashboard' &&
            to.path !== '/game'
          ) {
            next('/dashboard')
          }else{
            next()
          }


        })
        .catch(function (error) {
          console.log('Error verifying token:', error)
          localStorage.removeItem('token')
          localStorage.removeItem('username')
          next('/authentification')
        })
    }
  } else {
    /*
    const salon = loadSalonFromLocalStorage()

    if (salon && salon.gameLaunchState === true && to.path !== '/game') {
      return next('/game')
    } else if (salon && salon.codeSalon !== -1 && to.path !== '/dashboard' && to.path !== '/game') {
      return next('/dashboard')
    }
      */

    next()
  }
})

export default router
