import './assets/main.css'  //can import all external libraries inside this file 

import { createApp } from 'vue'
import App from './App.vue'  //App.vue contains the whole project that is to be run
import router from './router/index'
import { createPinia } from 'pinia'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app')
