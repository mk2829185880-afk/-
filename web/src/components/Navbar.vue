<template>
    <div class="navbar">
        <!--app.use(router) 执行时，Vue Router内部会自动把路由实例router和当前路由对象route，注入到整个 Vue 应用的全局上下文里。
        el-menu 组件内部，会直接拿到全局注入的 router 实例，所以这就是为什么给el-menu组件传递【:router="true"】便可以直接根据
        index进行路由跳转,default-active表示高亮-->
        <el-menu :default-active="route.fullPath" class="el-menu-demo" mode="horizontal" :router="true">
            <el-menu-item index="/">首页</el-menu-item>
            <el-menu-item index="/news">新闻中心</el-menu-item>
            <el-menu-item index="/product">产品与服务</el-menu-item>
            <el-menu-item @click="handleLogin">登录</el-menu-item>
        </el-menu>
        <div class="right">企业门户官网</div>
    </div>
</template>
<script setup>
import { useRoute } from 'vue-router';
const route = useRoute()
const handleLogin = () => {
    window.location.href = "http://localhost:5174"
    //浏览器BOM对象的属性,可以直接操控浏览器页面的地址栏信息，可以实现跨域请求
}
</script>
<style scoped>
.navbar {
    position: sticky;
    top: 0px;
    z-index: 1000;
}

.right {
    position: fixed;
    top: 0;
    right: 20px;
    widows: 100px;
    height: 60px;
    line-height: 60px;
    text-align: center;
}
</style>