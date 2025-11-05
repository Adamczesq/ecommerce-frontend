import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';

import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import {
  faUser,
  faLock,
  faShoppingCart,
  faSearch,
  faArrowLeft,
  faPlus,
  faMinus,
  faTrashAlt
} from '@fortawesome/free-solid-svg-icons';

library.add(faUser, faLock, faShoppingCart, faSearch, faArrowLeft, faPlus, faMinus, faTrashAlt);

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.component('font-awesome-icon', FontAwesomeIcon);

app.mount('#app');
