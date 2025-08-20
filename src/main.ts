import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import setAxiosDefaults from './lib/axios';

await setAxiosDefaults();

createApp(App).mount('#app');
