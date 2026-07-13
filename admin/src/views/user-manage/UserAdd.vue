<template>
    <el-page-header content="添加用户" icon="" title="用户管理"></el-page-header>
    <el-card style="max-width: 70%;margin-left: auto; margin-right: auto;margin-top: 30px;">
        <el-form ref="userFormRef" style="max-width: 80%;margin-left: auto; margin-right: auto;" :model="userForm"
            status-icon :rules="userFormrules" label-width="auto">
            <el-form-item label="用户名" prop="username">
                <el-input v-model="userForm.username" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
                <el-input v-model="userForm.password" type="password" autocomplete="off" />
            </el-form-item>
            <el-form-item label="角色">
                <el-select v-model="userForm.role">
                    <el-option label="管理员" :value="1" />
                    <el-option label="编辑" :value="2" />
                </el-select>
            </el-form-item>
            <el-form-item label="性别">
                <el-select v-model="userForm.gender">
                    <el-option label="保密" :value="0" />
                    <el-option label="男" :value="1" />
                    <el-option label="女" :value="2" />
                </el-select>
            </el-form-item>
            <el-form-item label="个人简介" prop="introduction">
                <el-input v-model="userForm.introduction" type="textarea" />
            </el-form-item>
            <el-form-item label="头像" prop="avatar">
                <Upload :avatar="userForm.avatar" @mkchange="saveFile" />
            </el-form-item>
            <div style="display: flex; justify-content: center; margin-top: 20px;">
                <el-button type="primary" @click="submitForm">
                    添加用户
                </el-button>
            </div>
        </el-form>
    </el-card>
</template>
<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import upload from "../../../util/upload.js"
import Upload from "../../components/upload/upload.vue";
import { useRouter } from 'vue-router'
const router = useRouter()
const userFormRef = ref()
const userForm = ref({ username: "", password: "", role: 1, introduction: "", avatar: "", file: null, gender: 1 })
const userFormrules = ref({
    username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
    password: [{ required: true, message: "请输入密码", trigger: "blur" }],
    introduction: [{ required: true, message: "请写个人简介", trigger: "blur" }],
    avatar: [{ required: true, message: "请上传头像", trigger: "blur" }]
})
const saveFile = (file) => {
    userForm.value.file = file
    userForm.value.avatar = URL.createObjectURL(file)
}
const submitForm = () => {
    userFormRef.value.validate(
        async (valid) => {
            if (valid) {
                const res = await upload("/adminapi/user/add", userForm)
                if (res.data.ActionType === "OK") {
                    ElMessage({
                        message: '成功更新数据!',
                        type: 'success',
                    })
                    setTimeout(() => {
                        router.push("/user-manage/adduser")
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
</script>