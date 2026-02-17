import { createApp } from 'vue'
import './style.css'
import './styles/theme.css'
import App from './App.vue'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import 'primeicons/primeicons.css';
import { router } from './router'
import { createPinia } from 'pinia'

const app = createApp(App);
app.use(router)
app.use(createPinia())
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }}).mount('#app')
