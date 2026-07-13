//配置路由器实例
//1.记得先安装依赖:npm install vue-router,然后才能导入方法来生成路由器实例
import { createRouter, createWebHashHistory } from "vue-router";
//2.导入组件
import Login from "../views/Login.vue";
import MainBox from "../views/MainBox.vue";
import { useDataStore } from "../store/DataStore";
//3.1导入动态路由规则
import RoutesConfig from "./config";
//3.2配置静态路由规则，对象型数组，每个对象有path、name和导入的component
const routes = [
  {
    path: "/login",
    name: "login",
    component: Login,
  },
  {
    path: "/mainbox",
    name: "mainbox",
    component: MainBox,
  },
];
//4.根据静态路由规则创建路由器实例，传进去一个配置对象，第一个表示路由模式，第二个是路由规则
const router = createRouter({
  history: createWebHashHistory(),
  routes,
});
//5.1创建一个函数，该函数负责给将动态路由添加到路由实例里面去
let isRouteLoaded = false;
//每次跳转之前，都需要走路由守卫，添加一个变量可以控制不需要每次都重复添加动态路由
function ConfigRouter() {
  if (isRouteLoaded) return;
  RoutesConfig.forEach((item) => {
    router.addRoute("mainbox", item);
    //这是路由器实例的方法，执行完这个方法后会生成新的路由，这里是给mainbox路由添加子路由
  });
  isRouteLoaded = true;
}
//5.2路由守卫，实现用户的权限认证
//路由器实例的方法beforeEach（这几个参数是在这个方法中被传进去的，并非全局变量或提前声明）
//第一个参数为目标路由对象，第二个为来源路由对象，第三个为next（）函数
router.beforeEach((to, from, next) => {
  if (to.name == "login") {
    next();
  } else {
    //localStorage是全局变量，可以将数据存到浏览器一块内存里（持久化存储的），不同网站有不同的localStorage
    if (localStorage.getItem("token")) {
      //1.根据实际情况动态添加路由，防止刷新后出现不了页面，至于为什么去看Questions.md的1
      if (!router.hasRoute(to.name)) {
        ConfigRouter();
        next({ ...to, replace: true });
        // next({ ...to, replace: true })内部会展开目标路由对象，它会让页面跳转到目标动态路由页面，它会重新进行导航（根据URL进行路由匹配 → beforeEach → 渲染）
        return;
      }
      //2.用户登陆后获取用户角色权限role，用来控制权限
      const role = useDataStore().userinfo?.role;
      //下面的if语句块是防止pinia加载的过慢，执行上面语句加载不出来用户信息中的role
      if (role === undefined) {
        next("/login");
        return;
      }
      //如果目标路由对象是用户相关组件，需要进行权限判断，如果确定跳转的目标路由对象包括用户组件而且用户信息的role不是管理员，那就跳转到错误组件
      if (to.meta.role && !to.meta.role.includes(role)) {
        next({ name: "error" });
      } else {
        next();
      }
    } else {
      next("/login");
    }
  }
});

//6.暴露出去router供main.js挂载到全局
export default router;
