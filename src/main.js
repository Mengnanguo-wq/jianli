import { createApp } from 'vue'
import './styles/variables.css'
import App from './App.vue'
import router from './router'
import { createI18n } from 'vue-i18n'
import zh from './locales/zh.json'
import en from './locales/en.json'

const savedLang = localStorage.getItem('lang') || 'zh'

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: savedLang,
  fallbackLocale: 'zh',
  messages: { zh, en }
})

const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')
