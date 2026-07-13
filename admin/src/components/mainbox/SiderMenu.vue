<template>
    <!--default-active控制高亮，router控制是否开启路由模式，collapse控制是否开启折叠-->
    <!--怎么实现的并不用关心，比如router为true，那组件拿到这个值后就会根据传进去的index和
    拿到的路由器实例（app.use已经配置好了，全局可用）进行路由匹配-->
    <el-menu :router="true" :collapse="DataStore.collapse" :default-active="route.fullPath">
        <el-menu-item index="/index">
            <el-icon>
                <HomeFilled />
            </el-icon>
            <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/center">
            <el-icon>
                <UserFilled />
            </el-icon>
            <span>个人中心</span>
        </el-menu-item>
        <el-sub-menu index="/user-manage" v-if="DataStore.userinfo.role === 1">
            <template #title>
                <el-icon>
                    <Avatar />
                </el-icon>
                <span>用户管理</span>
            </template>
            <el-menu-item index="/user-manage/adduser">添加用户</el-menu-item>
            <el-menu-item index="/user-manage/userlist">用户列表</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="/news-manage">
            <template #title>
                <el-icon>
                    <Promotion />
                </el-icon>
                <span>新闻管理</span>
            </template>
            <el-menu-item index="/news-manage/addnews">添加新闻</el-menu-item>
            <el-menu-item index="/news-manage/newslist">新闻列表</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="/product-manage">
            <template #title>
                <el-icon>
                    <Shop />
                </el-icon>
                <span>产品管理</span>
            </template>
            <el-menu-item index="/product-manage/addproduct">添加产品</el-menu-item>
            <el-menu-item index="/product-manage/productlist">产品列表</el-menu-item>
        </el-sub-menu>

    </el-menu>
</template>
<script setup>
import { HomeFilled, UserFilled, Avatar, Promotion, Shop } from '@element-plus/icons-vue';
import { useDataStore } from "../../store/DataStore.js"
import { useRoute } from 'vue-router';
const route = useRoute()
const DataStore = useDataStore()
</script>
<style scoped>
.el-menu {
    height: 100%;
}
</style>