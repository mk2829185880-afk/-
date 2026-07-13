<template>
    <el-page-header content="添加产品" icon="" title="产品管理"></el-page-header>
    <el-card style="max-width: 80%;margin-left: auto; margin-right: auto;margin-top: 30px;">
        <el-form ref="productFormRef" style="max-width: 95%;margin-left: auto; margin-right: auto;" :model="productForm"
            status-icon :rules="productFormrules" label-width="auto" class="demo-ruleForm">
            <el-form-item label="产品名称" prop="title">
                <el-input v-model="productForm.title" />
            </el-form-item>
            <el-form-item label="产品摘要描述" prop="introduction">
                <el-input v-model="productForm.introduction" type="textarea" />
            </el-form-item>
            <el-form-item label="产品详细描述" prop="detail">
                <el-input v-model="productForm.detail" type="textarea" />
            </el-form-item>
            <el-form-item label="产品图片" prop="cover">
                <Upload :avatar="productForm.cover" @mkchange="saveFile" />
            </el-form-item>
            <div style="display: flex; justify-content: center; margin-top: 20px;">
                <el-button type="primary" @click="submitForm">
                    添加产品
                </el-button>
            </div>
        </el-form>
    </el-card>
</template>
<script setup>
import { ref } from 'vue'
import upload from "../../../util/upload.js"
import Upload from "../../components/upload/upload.vue";
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
const router = useRouter()
const productFormRef = ref()
const productForm = ref({
    title: "",
    introduction: "",
    detail: "",
    cover: "",
    file: null,
})
const productFormrules = ref({
    title: [{ required: true, message: "请输入产品名称", trigger: "blur" }],
    introduction: [{ required: true, message: "请输入产品摘要描述", trigger: "blur" }],
    detail: [{ required: true, message: "请输入产品详细描述", trigger: "blur" }],
    cover: [{ required: true, message: "请上传产品图片", trigger: "blur" }]
})
const saveFile = (file) => {
    productForm.value.file = file
    productForm.value.cover = URL.createObjectURL(file)
}
const submitForm = () => {
    productFormRef.value.validate(
        async (valid) => {
            if (valid) {
                const res = await upload("/adminapi/product/list", productForm)
                if (res.data.ActionType === "OK") {
                    ElMessage({
                        message: '成功添加数据!',
                        type: 'success',
                    })
                    setTimeout(() => {
                        router.push("/product-manage/productlist")
                    }, 3000)
                } else {
                    ElMessage.error({
                        message: '添加失败！请您重试！'
                    })
                }
            } else { alert("请输入完整信息") }
        })


}
</script>