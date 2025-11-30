import { createApp } from 'vue'
import './style.css'

// @ts-ignore
import VueApexCharts from "vue3-apexcharts"

// @ts-ignore
import App from './App.vue'

const app = createApp(App)
app.use(VueApexCharts)
app.mount('#app')
