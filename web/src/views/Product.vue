<template>
    <el-carousel height="calc(100vh - 60px)" direction="vertical" :autoplay="true" v-if="productList.length">
        <el-carousel-item v-for="item in productList" :key="item._id" class="carousel-item">
            <div class="image" :style="{ backgroundImage: `url(http://localhost:3000/${item.cover})` }">
            </div>
            <el-card class="product-card">
                <template #header>
                    <div class="card-header">
                        <span>{{ item.title }}</span>
                    </div>
                </template>
                <div>{{ item.introduction }}</div>
                <div class="detail">{{ item.detail }}</div>
            </el-card>
        </el-carousel-item>
    </el-carousel>
    <el-empty v-else description="暂无产品" height="calc(100vh - 60px)" />
</template>
<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
const productList = ref([])
onMounted(
    async () => {
        const res = await axios.get("/webapi/product/list")
        productList.value = res.data.data
    }
)
</script>
<style lang="css" scoped>
.carousel-item {
    position: relative;
    /* 让卡片相对于轮播项定位 */
}

.image {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
}

.product-card {
    position: absolute;
    bottom: 10px;
    left: 0px;
    height: 100%;
    width: 50%;
    background-color: rgba(255, 255, 255, 0.5);
    /* 半透明白色背景 */
    z-index: 1;

    .detail {
        margin-top: 20px;
    }
}
</style>