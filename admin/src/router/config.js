/* 该文件用来配置动态子路由，动态子路由和嵌套路由还是不一样的，动态路由的path可以带/，表示是绝对路径，
例如第一个路由直接在浏览器/index就可以渲染出来组件，不需要加父路由前缀，但是它和独立路由又有区别，它会在
父路由对应组件渲染出来之后它才渲染（和嵌套路由一样，但是写法更简洁，而且它不用写死在静态路由规则会更灵活） */
import HomePage from "../views/homepage/HomePage.vue";
import Center from "../views/center/Center.vue";
import NewsAdd from "../views/news-manage/NewsAdd.vue";
import NewsList from "../views/news-manage/NewsList.vue";
import NewsEdit from "../views/news-manage/NewsEdit.vue";
import ProductAdd from "../views/product-manage/ProductAdd.vue";
import ProductList from "../views/product-manage/ProductList.vue";
import UserAdd from "../views/user-manage/UserAdd.vue";
import UserList from "../views/user-manage/UserList.vue";
import NotFound from "../views/notfound/NotFound.vue";
const routes = [
  {
    path: "/index",
    name: "index",
    component: HomePage,
  },
  {
    path: "/center",
    name: "center",
    component: Center,
  },
  {
    path: "/user-manage/adduser",
    name: "user-add",
    component: UserAdd,
    meta: { role: [1] },
    //用来控制用户权限,为什么直接写role: [1]，
    //是因为vue-router在动态添加路由时会过滤自定义字段，所以放在官方定义的meta对象中
  },
  {
    path: "/user-manage/userlist",
    name: "user-list",
    component: UserList,
    meta: { role: [1] },
  },
  {
    path: "/news-manage/addnews",
    name: "news-add",
    component: NewsAdd,
  },
  {
    path: "/news-manage/editnews/:id",
    name: "news-edit",
    component: NewsEdit,
  },
  {
    path: "/news-manage/newslist",
    name: "news-list",
    component: NewsList,
  },
  {
    path: "/product-manage/addproduct",
    name: "product-add",
    component: ProductAdd,
  },
  {
    path: "/product-manage/productlist",
    name: "product-list",
    component: ProductList,
  },
  {
    path: "/",
    name: "redirected",
    redirect: "/index", //登陆后，会重定向到homepage这个主页，而且要特别注意，哈希模式下，#后面才是开始写路径
  },
  {
    path: "/:id(.*)*",
    name: "error",
    component: NotFound,
  },
  //如果都没有匹配，其他任意字符都会跳转notfound.vue，而且这个一定要放到最后，因为路由匹配的时候是从上到下匹配，这个路由的意思是任意路径
];

export default routes;
