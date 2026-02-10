import { createApp } from 'vue';
import App from './App.vue';
import './style.css';

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  tg.setHeaderColor('#09090b');
  tg.setBackgroundColor('#09090b');
}

createApp(App).mount('#app');
