import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import vuetify from './plugins/vuetify'
import ajax from "./util/ajax";

Vue.config.productionTip = false
Vue.prototype.$http = ajax

import './css/index.css'

new Vue({
  router,
  store,
  vuetify,
  render: h => h(App)
}).$mount('#app')
