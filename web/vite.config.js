import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      //匹配需要代理的请求路径前缀
      "/adminapi": {
        target: "http://localhost:3000", //后端接口地址
        changeOrigin: true, //修改请求头的Origin，解决后端跨域拦截
      },
      "/webapi": {
        target: "http://localhost:3000", //后端接口地址
        changeOrigin: true, //修改请求头的Origin，解决后端跨域拦截
      },
    },
  },
});
