import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router/index.js";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import Particles from "particles.vue3";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import "../util/axios.config.js";
const app = createApp(App); //创建应用实例，管理全局配置
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);
app.use(ElementPlus);
app.use(Particles);
app.use(router); //配置路由环境
app.use(pinia); //配置pinia环境
app.mount("#app"); //生成根组件实例
