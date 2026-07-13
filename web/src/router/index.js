import { createRouter, createWebHistory } from "vue-router";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import Home from "../views/Home.vue";
import News from "../views/News.vue";
import Product from "../views/Product.vue";
import NewsDetail from "../views/NewsDetail.vue";
const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/news",
    name: "news",
    component: News,
  },
  {
    path: "/newsdetail/:id",
    name: "newsdetail",
    component: NewsDetail,
  },
  {
    path: "/product",
    name: "product",
    component: Product,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
// 关闭右上角的加载圈，让进度条更纯粹
NProgress.configure({ showSpinner: false });
router.beforeEach((to, from, next) => {
  // 每次切换页面时，启动进度条
  NProgress.start();
  next();
});
router.afterEach(() => {
  // 页面加载完成，结束进度条
  NProgress.done();
});

export default router;
