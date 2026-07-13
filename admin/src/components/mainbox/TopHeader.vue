<template>
    <div class="main">
        <div class="left">
            <el-icon @click="handleCollapse" :size="30">
                <Menu />
            </el-icon>
            <span style="margin-left: 10px;">企业门户网站管理系统</span>
        </div>
        <div class="right">
            <span style="margin-right: 20px;">欢迎 {{ DataStore.userinfo.username }} 回来</span>
            <el-dropdown>
                <span style="margin-right: 20px;">
                    <el-icon :size="30" color="white">
                        <User />
                    </el-icon>
                </span>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item @click="handleCenter">个人中心</el-dropdown-item>
                        <el-dropdown-item @click="handleLogout">退出</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>
</template>
<script setup>
import { Menu, User } from '@element-plus/icons-vue';
import { useDataStore } from "../../store/DataStore.js"
import { useRouter } from 'vue-router';
const DataStore = useDataStore()
const handleCollapse = () => {
    DataStore.collapse = !DataStore.collapse
}
const router = useRouter()
const handleCenter = () => {
    router.push("/center")
}
const handleLogout = () => {
    localStorage.removeItem("token")
    DataStore.userinfo = {}
    router.push("/login")
}
</script>
<style lang="scss" scoped>
.main {
    background-color: rgb(31, 28, 43);
    color: aliceblue;
    width: 100%;
    height: 60px;
    line-height: 60px;
    display: flex;
    //将一个容器设置为弹性容器
    justify-content: space-between;
    //控制子元素在主轴上的对齐方式。第一个子元素紧贴容器左边缘，最后一个子元素紧贴容器右边缘
    align-items: center;
    //控制子元素在交叉轴（和主轴相交的另外一条轴）上的对齐方式。由于上面主轴从左到右，那交叉轴就从上到下。
}

.left {
    //.left 容器设置为 Flex 容器，其直接子元素将遵循 Flex 布局规则排列（默认水平排列）
    padding-left: 20px;
    display: flex;

    //由于图标<Menu>在el-icon容器里面，left容器的 display: flex;只把el-icon容器设置成了弹性元素，但是图标<Menu>
    //并非弹性容器，所以下面这个css就是让所有图标在el-icon容器里面居中，要是不写这个，那图标会跑到el-icon容器左上角
    i {
        margin: auto;
        //margin: auto 通常用于水平居中
        //在 Flex 容器的主轴和交叉轴上均自动分配剩余空间，从而实现元素在剩余空间中的完全居中
    }
}

.right {
    display: flex;

    .el-dropdown {
        margin: auto;
    }
}
</style>