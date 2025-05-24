import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import './assets/main.css' // Adaptez le chemin vers votre fichier main.css
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'


import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCreativeCommons, faCreativeCommonsBy, faLinkedin  } from '@fortawesome/free-brands-svg-icons'

library.add(faCreativeCommons, faCreativeCommonsBy, faLinkedin)

const app = createApp(App)
const pinia = createPinia()

app.component('font-awesome-icon', FontAwesomeIcon)

pinia.use(piniaPluginPersistedstate)

app.use(pinia).use(router)

app.mount('#app')
