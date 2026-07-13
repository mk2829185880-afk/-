import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
//当路径不是以.或者..开头的时候，自动去项目根目录的 node_modules 文件夹里寻找
//Vite 会把 index.css 的内容插入到 index.html 的 <head> 标签里的 <style> 标签中
//所以elementplus可以直接用这个样式
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
const app = createApp(App); //创建应用实例，管理全局配置
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);
app.use(ElementPlus);
app.use(router); //配置路由环境
app.use(pinia); //配置pinia环境
app.mount("#app"); //生成根组件实例
