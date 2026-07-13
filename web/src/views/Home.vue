<template>
    <div class="container">
        <el-carousel trigger="click" height="calc(100vh - 60px)">
            <el-carousel-item :key="1">
                <div :style="{ backgroundImage: `url(${homeImg1})` }" class="carousel-image"></div>
            </el-carousel-item>
            <el-carousel-item :key="2">
                <div :style="{ backgroundImage: `url(${homeImg2})` }" class="carousel-image"></div>
            </el-carousel-item>
            <el-carousel-item :key="3">
                <div :style="{ backgroundImage: `url(${homeImg3})` }" class="carousel-image"></div>
            </el-carousel-item>
        </el-carousel>
        <div class="center">互联网+时代</div>
    </div>
</template>
<script setup>
import homeImg1 from '../assets/home1.jpg'
import homeImg2 from '../assets/home2.jpg'
import homeImg3 from '../assets/home3.jpg'
</script>
<style scoped>
/*.carousel-image表示类选择器，它定义的样式对所有class名为carousel-image的容器生效*/
.carousel-image {
    width: 100%;
    height: 100%;
    background-size: cover;
    /*让背景等比例放大，让背景图片铺满，超出的部分会被裁掉*/
    background-position: center;
    /*背景图片水平和垂直居中*/
}

.container {
    position: relative;
    /*给属性为position: absolute的容器一个位置上的参考，成为该容器的参考物*/
}

.center {
    position: absolute;
    /*假如一个容器中的css属性包含这条，那么说明该容器不会像其他容器一样按顺序排列
    可以把网页想象成一张 “大画布”，正常的元素都是按顺序 “贴” 在画布上的，每个元素都会占自己的位置，后面的元素会跟着排。
    而 position: absolute 相当于把这个元素从 “正常队伍” 里揪出来，它不再占原来的位置，变成了 “悬浮” 在画布上的状态。*/
    left: 50%;
    /*left: 50%：让这个元素的左边缘，距离参照物的左边缘的距离 = 参照物宽度的 50%。*/
    top: 50%;
    /*top: 50%：让这个元素的上边缘，距离参照物的上边缘的距离 = 参照物高度的 50%*/
    transform: translate(-50%, -50%);
    /*经过前两个属性，只能让该容器的左上角,\translate(-50%, -50%) 里的百分比，是相对于元素自身的宽高，而不是参照物的；
    -50%（x 轴）：让元素向左平移自身宽度的 50%；-50%（y 轴）：让元素向上平移自身高度的 50%。*/
    height: 100px;
    line-height: 100px;
    font-size: 60px;
    color: white;
    text-align: center;
    /*元素内部文本水平居中*/
}
</style>