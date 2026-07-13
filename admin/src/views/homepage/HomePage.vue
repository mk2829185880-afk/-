<template>
    <el-page-header content="首页" icon="" title="企业门户网站管理系统"></el-page-header>
    <el-card class="box-card">
        <el-row>
            <el-col :span="6">
                <el-avatar :size="100" :src="avatarUrl" />
            </el-col>
            <el-col :span="18">
                <h3>欢迎{{ DataStore.userinfo.username }}回来,{{ welcomeText }}</h3>
            </el-col>
        </el-row>
    </el-card>

    <el-card class="product-card">
        <template #header>
            <h3 class="card-title">公司产品</h3>
        </template>
        <div class="carousel-wrapper">
            <el-carousel height="355px" autoplay class="carousel-box" :interval="4000">
                <el-carousel-item v-for="item in coverList" :key="item.id">
                    <img :src="`http://localhost:3000/${item.cover}`" class="carousel-img" />
                    <div class="carousel-title">{{ item.title }}</div>
                </el-carousel-item>
            </el-carousel>
            <el-carousel height="355px" autoplay class="carousel-box" :interval="2000">
                <el-carousel-item v-for="item in coverList" :key="item.id">
                    <img :src="`http://localhost:3000/${item.cover}`" class="carousel-img" />
                    <div class="carousel-title">{{ item.title }}</div>
                </el-carousel-item>
            </el-carousel>
        </div>
    </el-card>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import axios from 'axios'
import { useDataStore } from "../../store/DataStore.js"

const DataStore = useDataStore()

//使用计算属性是为了在模板中的表达式更加简洁
const avatarUrl = computed(
    () => DataStore.userinfo.avatar ? "http://localhost:3000/" + DataStore.userinfo.avatar : `https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png`
)

const welcomeText = computed(
    () => {
        const hour = new Date().getHours()
        if (hour < 12) {
            return "早上好"
        } else if (hour >= 12 && hour < 18) {
            return "下午好"
        } else if (hour >= 18) {
            return "晚上好"
        }
    }
)

const coverList = ref([])

onMounted(async () => {
    const res = await axios.get("/adminapi/product/list")
    coverList.value = res.data.data
})
</script>

<style lang="scss" scoped>
.box-card {
    margin-top: 30px;
}

.product-card {
    margin-top: 30px;
    height: auto; // 取消固定高度，由内容撑开

    // 标题居中
    .card-title {
        text-align: center;
        margin: 0; // 去除默认外边距，防止上下不居中
    }

    .carousel-wrapper {
        display: flex;
        justify-content: space-evenly; // 实现：左边距 = 中间距 = 右边距
        align-items: center;
        width: 100%;
    }

    // 控制单个轮播图容器的宽度
    .carousel-box {
        width: 330px;
        border-radius: 8px; // 可选：让轮播图边角圆润好看点
        overflow: hidden;
    }
}

//轮播项中的图片元素
.carousel-img {
    width: 100%;
    height: 100%; // 留出底部空间给标题
    object-fit: cover;
}

//轮播项中的标题容器
.carousel-title {
    position: absolute; // 绝对定位，脱离原本的位置
    bottom: 0; // 贴在最底下
    left: 0;
    width: 100%; // 宽度撑满
    height: 60px; // 固定高度
    line-height: 60px;
    //当把一段单行文字的 line-height 设置得和它父容器的 height（高度）一模一样时，这段文字就会在这个容器里完美地“上下垂直居中”。
    text-align: center;
    background: rgba(0, 0, 0, 0.5); // 0.5代表50%透明度
    color: #ffffff;
    z-index: 10; // 确保它在图片上方
}
</style>