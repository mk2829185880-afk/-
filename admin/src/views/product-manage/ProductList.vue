<template>
    <el-page-header content="产品列表" icon="" title="产品管理"></el-page-header>
    <el-table :data="tableData" style="width: 95%;margin-top: 30px;margin-left: auto; margin-right: auto;">
        <el-table-column prop="title" label="标题" width=auto></el-table-column>
        <el-table-column prop="introduction" label="简要描述" width=auto></el-table-column>
        <el-table-column label="更新时间">
            <template #default="scope">
                {{ formatTime(scope.row.editTime, 'YYYY-MM-DD') }}
            </template>
        </el-table-column>
        <el-table-column label="操作">
            <template #default="scope">
                <el-button circle :icon="Edit" @click="handleEdit(scope.row)">
                </el-button>
                <el-button circle :icon="Delete" type="danger" @click="handleDelete(scope.row)">
                </el-button>
            </template>
        </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" title="编辑产品" width="500" center>
        <el-form ref="productFormRef" style="max-width: 600px" :model="productForm" status-icon label-width="auto"
            class="demo-ruleForm" :rules="productFormrules">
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
                <Upload :avatar="productForm.cover" @mkchange="getFile" />
            </el-form-item>
            <div style="display: flex; justify-content: center; margin-top: 20px;">
                <el-button type="primary" @click="submitForm">
                    更新
                </el-button>
            </div>
        </el-form>
    </el-dialog>
    <el-dialog v-model="deleteVisible">
        <h2>您确定删除该条数据吗？</h2>
        <div style="text-align: right; margin: 0">
            <el-button size="small" text @click="deleteVisible = false">取消</el-button>
            <el-button size="small" type="primary" @click="confirmDelete">
                确定
            </el-button>
        </div>
    </el-dialog>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { formatTime } from '../../../util/formattime'
import { Edit, Delete } from '@element-plus/icons-vue'
import Upload from '../../components/upload/Upload.vue'
import upload from '../../../util/upload'
const tableData = ref([])
const deleteData = ref({})
const deleteVisible = ref(false)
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
const productFormRef = ref()
const dialogVisible = ref(false)
onMounted(async () => {
    await getTableData()
})
const router = useRouter()//获取路由器实例方便跳转
const getTableData = async () => {
    const res = await axios.get("/adminapi/product/list")
    if (res.data.ActionType === "OK") {

        tableData.value = res.data.data
    }
}

const handleDelete = (data) => {
    deleteVisible.value = true
    deleteData.value = data
}

const confirmDelete = async () => {
    const res = await axios.delete(`/adminapi/product/list/${deleteData.value._id}`)
    if (res.data.ActionType === "OK") {
        ElMessage({
            message: '删除成功!',
            type: 'success',
        })
        deleteVisible.value = false
        getTableData()
    } else {
        ElMessage.error({
            message: '删除失败！请您重试！'
        })
    }

}
const getFile = (file) => {
    productForm.value.file = file
    productForm.value.cover = URL.createObjectURL(file)
}
const handleEdit = (data) => {
    productForm.value = data
    dialogVisible.value = true
}
const submitForm = async () => {
    const res = await upload(`/adminapi/product/list/${productForm.value._id}`, productForm)
    if (res.data.ActionType === "OK") {
        ElMessage({
            message: '数据更新成功!',
            type: 'success',
        })
        dialogVisible.value = false
    } else {
        ElMessage.error({
            message: '更新失败！请您重试！'
        })
    }

}

</script>
<style scoped>
:deep(.preview-content img) {
    max-width: 100%;
    height: auto;
    display: block;
    /* 避免图片底部留白，可选 */
}
</style>