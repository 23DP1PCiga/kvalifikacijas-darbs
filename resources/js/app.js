
import './bootstrap'
import { createApp } from 'vue'
import App from './components/App.vue'
import router from './router'

import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

import '../css/app.css'

const vuetify = createVuetify({
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          pine: '#302F2C',
          paper: '#EFEDE3',
          mist: '#D2CFC2',
          sage: '#E3E0D4',
          clay: '#B87D65',
          muted: '#77746C',

        
        },
      },
    },
  },
})

createApp(App)
  .use(router)
  .use(vuetify)
  .mount('#app')
