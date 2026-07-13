<template>
    <el-row :gutter="20">
        <el-col :span="17" :offset="1">
            <h2>{{ newsDetail.title }}</h2>
            <div class="time">{{ formatTime(newsDetail.editTime, 'YYYY年MM月DD日 HH:mm') }}</div>
            <el-divider>
                <el-icon><star-filled /></el-icon>
            </el-divider>
            <div class="detail-content" v-html="newsDetail.content"></div>
        </el-col>
        <el-col :span="4" :offset="1" :pull="1">
            <el-card style="max-width: 480px">
                <template #header>
                    <div class="card-header">
                        <span>最近新闻</span>
                    </div>
                </template>
                <div v-for="item in topNews" class="topnews-card" @click="changeNews(item._id)">
                    <span>{{ item.title }}</span>
                    <div class="time">{{ formatTime(item.editTime, 'YYYY年MM月DD日 HH:mm') }}</div>
                </div>
            </el-card>
        </el-col>
    </el-row>
</template>
<script setup>
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { formatTime } from '../../util/formattime';
import { StarFilled } from '@element-plus/icons-vue'
const route = useRoute()
const newsDetail = ref({})
const topNews = ref([])

onMounted(
    () => {
        fetchData(route.params.id)
    }
)
const fetchData = async (newsid) => {
    const res = await axios.get(`/webapi/news/list/${newsid}`)
    newsDetail.value = res.data.data
    const res2 = await axios.get(`/webapi/news/toplist/${newsid}?limit=3`)
    topNews.value = res2.data.data
}
const router = useRouter()
const changeNews = (newsid) => {
    router.push(`/newsdetail/${newsid}`)
}
//假如不加watch监听的话，当点击侧边栏卡片的时候并不会跳转到对应新闻详情页面
//会出现只有地栏址变化，而页面没有更新的情况，这是因为当点击卡片时，会触发事件
//执行回调函数，回调函数中router.push跳转的是本组件实例对应的页面，Vue Router
//在路由变化时，如果匹配的是同一个组件（比如都是 NewsDetail 组件），默认会
//复用当前组件实例，而不是销毁重建，但是onMounted只会在第一次创建组件实例时
//执行，所以即使id变了，onMounte不会执行，数据依旧是原来的旧数据
//当加上watch来监听当前路由id的话，当点击侧边栏卡片的时候，会重新调用接口
//拿到新的数据，从而实现响应式更新
watch(
    () => route.params.id,
    (newId) => {
        fetchData(newId);
    }
);
</script>
<style scope lang="scss">
.el-row {
    margin-top: 30px;
}

.time {
    font-size: 13px;
    color: gray;
    margin-top: 8px;

}

.detail-content {
    img {
        max-width: 100%; // 图片宽度不超过容器
        height: auto; // 高度自动，保持比例
        display: block; // 避免图片底部多余空白}
    }
}

.topnews-card {
    margin-top: 6px;
    margin-bottom: 30px;
}
</style>