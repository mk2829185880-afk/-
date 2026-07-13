<template>
    <el-page-header content="个人中心" icon="" title="企业门户网站管理系统"></el-page-header>
    <el-row :gutter="20">
        <el-col :span="5" :offset="1">
            <el-card style="max-width: 480px" class="box-card">
                <el-avatar :size="100" :src="avatarUrl" />
                <h3>{{ identity }}</h3>
                <h5>{{ DataStore.userinfo.username }}</h5>
            </el-card>
        </el-col>
        <el-col :span="14" :offset="3" :pull="1">
            <el-card>
                <template #header>
                    <div class="centercard-header">
                        <span>个人信息</span>
                    </div>
                </template>
                <el-form ref="userFormRef" style="max-width: 600px" :model="userForm" :rules="userformrules"
                    label-width="auto" class="centercard-userform">
                    <el-form-item label="用户名" prop="username">
                        <el-input v-model="userForm.username" />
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
                    <div style="display: flex; justify-content: center; margin-top: 80px;">
                        <el-button type="primary" @click="submitForm()">
                            更新
                        </el-button>
                    </div>
                </el-form>
            </el-card>
        </el-col>
    </el-row>
</template>
<script setup>
import { useDataStore } from "../../store/DataStore.js"
import { computed, ref } from "vue";
import upload from "../../../util/upload.js"
import Upload from "../../components/upload/upload.vue";
import { ElMessage } from 'element-plus'
const DataStore = useDataStore()
const avatarUrl = computed(() => {
    //有头像的话会默认从服务器静态资源目录下面去找
    if (DataStore.userinfo.avatar) {
        return `http://localhost:3000/${DataStore.userinfo.avatar}`
    } else {
        // 否则显示默认头像
        return `https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png`
    }
})
const identity = computed(() => {
    if (DataStore.userinfo.role == 0) {
        return "编辑"
    } else {
        return "管理员"
    }
})
const userFormRef = ref()
//这里单向绑定的目的是为了在第一次点击这个页面就能显示出来信息
const { username, gender, introduction, avatar, userid } = DataStore.userinfo
const userForm = ref({ username, gender, avatar, introduction, file: null, userid })
//里面是属性和值相同情况下对象的简写法
//要注意：avatar代表两个值，一个是数据库中的头像地址，另外一个是根据文件数据临时生成URL地址（实现上传组件点击上传后能够显示在页面的功能）
const userformrules = ref({
    username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
    gender: [{ required: true, message: "请选择性别", trigger: "blur" }],
    introduction: [{ required: true, message: "请写个人简介", trigger: "blur" }],
    avatar: [{ required: true, message: "请上传头像", trigger: "blur" }]
})

const saveFile = (file) => {
    userForm.value.file = file
    userForm.value.avatar = URL.createObjectURL(file)
}
const submitForm = () => {
    //.validate() 是表单组件自带的验证方法，布尔值valid存储验证结果
    userFormRef.value.validate(
        async (valid) => {
            if (valid) {
                const res = await upload("/adminapi/user/upload", userForm)
                if (res.data.ActionType === "OK") {
                    DataStore.userinfo = res.data.UserInfo
                    ElMessage({
                        message: '更新成功！',
                        type: 'success',
                    })
                }
                else {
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
<style>
.el-row {
    margin-bottom: 20px;
    margin-top: 20px;
}

.el-row:last-child {
    margin-bottom: 0;
}

.el-col {
    border-radius: 4px;
}

/*命名这么长是为了防止继续全局污染样式*/
.centercard-header {
    text-align: center;
}

.centercard-userform {
    margin: 0 auto;
}


.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    text-align: center;
}

.avatar {
    width: 178px;
    height: 178px;
}
</style>