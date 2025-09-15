import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Authentification from '../pages/Authentification.vue'
import Dashboard from '../pages/Dashboard.vue'
import Game from '../pages/Game.vue'
import { useSalonStore } from '@/stores/salonStore'
import { useGameStore } from '@/stores/gameStore'
import { disconnectSocket } from '@/services/socket'
import { API_CONFIG } from '@/config/api'
import About from '@/pages/AboutPage.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/authentification', component: Authentification },
  { path: '/about', component: About },

  // Avec l'authentification activé
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/game', component: Game, meta: { requiresAuth: true } },

  // Sans l'authentification activé
  //  { path: '/dashboard', component: Dashboard },
  //  { path: '/game', component: Game },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const salonStore = useSalonStore()
  const gameStore = useGameStore()

  const username = localStorage.getItem("username")
  if(username){
    salonStore.setPseudoLocal(username)
  }else{
    salonStore.setPseudoLocal('')
  }

  console.log('index.js: ', salonStore.$state)

  const token = localStorage.getItem('token')

  if (!token) {
    console.log('reset router')
    salonStore.reset()
    gameStore.reset()
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    disconnectSocket()

    if (to.matched.some((record) => record.meta.requiresAuth)) {
      next('/authentification')
    } else {
      next()
    }
  } else {
    console.log("verify token",token)
    fetch(`${API_CONFIG.BASE_URL}/auth/verify-token`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },

    })
      .then(function (response) {
        if (response.ok) {
          console.log()
          return response.json()
        } else {
          console.log(response.status)
          throw new Error('Err ' + response.status)
        }
      })
      .then(function (data) {
        console.log('Token is valid:', data)

        if (salonStore.gameLaunchState === true && to.path !== '/game') {
          console.log('next game')
          next('/game')
        } else if (salonStore.gameLaunchState === false && salonStore.codeSalon !== -1 && to.path !== '/dashboard') {
          console.log('next dashboard',salonStore.codeSalon)
          next('/dashboard')
        } else if(to.path ==="/authentification")
        {
          next('/dashboard')
        }else
        {
          next()
        }
      })
      .catch(function (error) {
        console.log('Error verifying token:', error)
        salonStore.reset()
        gameStore.reset()
        localStorage.removeItem('token')
        localStorage.removeItem('username')
        if (to.matched.some((record) => record.meta.requiresAuth)) {
          next('/authentification')
        } else {
          next()
        }
      })
  }
})

export default router
