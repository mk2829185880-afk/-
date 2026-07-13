import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vite.dev/config/
//反向代理的配置：vite启动的开发服务器主要负责实时编译代码交给浏览器和托管静态资源等，当浏览器发送跨域请求的时候，这个请求并不会交给前端服务器
//而是会交给后端服务器，后端服务器返回内容会直接交给浏览器，浏览器检查响应和请求是否同源，不同源会拦截；
//配置反向代理：在配置文件中定义好后端服务器地址和端口号，前端的axios请求直接写成相对路径，那么这个请求会被浏览器看作该请求是请求前端服务器
//的资源的一个请求，然后本地服务器看到配置文件之后就会明白，他会根据请求地址交给相应的后端服务器，后端服务器返回响应交给前端服务器而不是直接交给
//浏览器，跨域请求的限制只有浏览器才会有，服务器之间没有跨域限制，然后前端服务器再把响应的资源交给浏览器
//整个过程相当于前端服务器做了代理，让浏览器认为请求和响应都是同源的而非跨域的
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
