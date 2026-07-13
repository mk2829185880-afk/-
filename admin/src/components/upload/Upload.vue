<template>
    <el-upload class="avatar-uploader" action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
        :show-file-list="false" :auto-upload="false" :on-change="handleChange">
        <img v-if="props.avatar" :src="updateAvatar" class="avatar" />
        <el-icon v-else class="avatar-uploader-icon">
            <Plus />
        </el-icon>
    </el-upload>
</template>
<script setup>
import { Plus } from '@element-plus/icons-vue'
import { defineEmits, defineProps } from 'vue';
import { computed } from 'vue';
const props = defineProps(["avatar"])
const emit = defineEmits(["mkchange"])
//实现的功能：1.有更新前上传图片预览功能 2.点不点“+”号上传图片时，页面也能根据数据库中存储的地址正常显示图片
const updateAvatar = computed(() => {
    return props.avatar.includes('blob') ? props.avatar : 'http://localhost:3000/' + props.avatar
})
//组件标签的on-change属性代表每次文件状态改变后进行的回调函数，文件状态包括上传前、上传中、上传成功、上传后等等;主要是想实现当点击上传后，图片会显示在页面中，但是并不会交给后端
const handleChange = (file) => {
    //file.raw是包含最底层文件信息的一个对象，无法直接给浏览器解析，src属性只能接收的值：网络地址、相对路径、临时blob URL（也就是下面URL对象创建的字符串地址）
    emit("mkchange", file.raw)//触发自定义事件
}
</script>
