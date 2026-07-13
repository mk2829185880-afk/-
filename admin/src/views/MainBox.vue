<template>

    <div class="common-layout">
        <el-container>
            <el-aside>
                <SiderMenu />
            </el-aside>
            <el-container>
                <el-header>
                    <TopHeader />
                </el-header>
                <el-main>
                    <router-view></router-view>
                </el-main>
            </el-container>
        </el-container>
    </div>
</template>
<script setup>
import SiderMenu from '../components/mainbox/SiderMenu.vue';
import TopHeader from '../components/mainbox/TopHeader.vue';
</script>
<style scoped>
.common-layout {
    width: 100%;
    height: 100vh;
}

.el-aside {
    height: 100vh;
    width: auto
}

/*这里只是设置了侧边栏容器，侧边栏容器里面还有一个el-menu菜单容器*/

.el-header {
    padding: 0px;
}

.el-main {
    height: calc(100vh - 60px);
    /* 减去头部高度，60px 为 TopHeader 的高度 */
    overflow-y: auto;
    /*果内容没有超出容器高度，则不显示滚动条；如果内容超出，则自动显示垂直滚动条。*/
}
</style>