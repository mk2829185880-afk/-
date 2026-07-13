<template>
    <el-page-header @back="goBack" content="创建新闻" title="新闻管理"></el-page-header>
    <el-card style="max-width: 80%;margin-left: auto; margin-right: auto;margin-top: 30px">
        <el-form ref="newsFormRef" style="max-width: 95%;margin-left: auto; margin-right: auto" :model="newsForm"
            :rules="newsrules" label-width="auto">
            <el-form-item label="标题" prop="title">
                <el-input v-model="newsForm.title" />
            </el-form-item>
            <el-form-item label="内容" prop="content">
                <editor @newsChange="handleChange" :htmlData="newsForm.content" />
            </el-form-item>
            <el-form-item label="类别" prop="category">
                <el-select v-model="newsForm.category" placeholder="Activity zone">
                    <el-option label="最新动态" :value=1 />
                    <el-option label="典型案例" :value=2 />
                    <el-option label="通知公告" :value=3 />
                </el-select>
            </el-form-item>
            <el-form-item label="封面" prop="cover">
                <Upload @mkchange="getFile" :avatar="newsForm.cover" />
            </el-form-item>
            <div style="display: flex; justify-content: center; margin-top: 20px;">
                <el-button type="primary" @click="submitForm">
                    更新
                </el-button>
            </div>
        </el-form>
    </el-card>
</template>
<script setup>
import { useRouter, useRoute } from 'vue-router'
import { onMounted, ref } from 'vue'
import editor from "../../components/editor/Editor.vue"
import Upload from '../../components/upload/upload.vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'
import upload from '../../../util/upload'
const newsFormRef = ref({})
const newsrules = ref({
    title: [{ required: true, message: "请输入标题", trigger: "blur" }],
    category: [{ required: true, message: "请选择类别", trigger: "blur" }],

})
const newsForm = ref({
    title: "",
    content: "",
    category: 1,//1——最新动态 2——典型案列 3——通知公告
    cover: "",
    file: null,
    isPublish: 0//0——未发布 1——已发布
})
const router = useRouter()
const route = useRoute()
onMounted(
    async () => {
        const res = await axios.get(`/adminapi/news/list/${route.params.id}`)
        if (res.data.ActionType === "OK") {
            newsForm.value = res.data.data[0]
        }
    }
)
const handleChange = (newsHtml) => {
    newsForm.value.content = newsHtml
}
const getFile = (file) => {
    newsForm.value.cover = URL.createObjectURL(file)
    newsForm.value.file = file
}
const submitForm = () => {
    newsFormRef.value.validate(
        async (valid) => {
            if (valid) {
                const res = await upload(`/adminapi/news/list/${route.params.id}`, newsForm)
                if (res.data.ActionType === "OK") {
                    ElMessage({
                        message: '成功更新数据!',
                        type: 'success',
                    })
                    setTimeout(() => {
                        router.push('/news-manage/newslist')
                    }, 3000)
                } else {
                    ElMessage.error({
                        message: '更新失败！请您重试！'
                    })
                }
            } else {
                ElMessage({
                    message: '请填写完整必要信息！',
                    type: 'warning',
                })
            }
        })
}
const goBack = () => {
    router.back()
}

</script>
<style lang="css" scoped>
.el-form {
    margin-top: 10px;
}
</style>