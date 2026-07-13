<template>
    <el-page-header content="添加列表" icon="" title="用户管理"></el-page-header>
    <el-table :data="tableData" style="width: 95%;margin-top: 30px;margin-left: auto; margin-right: auto;">
        <el-table-column prop="username" label="用户名" />
        <el-table-column label="头像">
            <template #default="scope">
                <div v-if="scope.row.avatar">
                    <el-avatar :size="50" :src="'http://localhost:3000/' + scope.row.avatar" />
                </div>
                <div v-else>
                    <el-avatar :size="50" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" />
                </div>
            </template>
        </el-table-column>
        <el-table-column label="角色">
            <template #default="scope">
                <el-tag v-if="scope.row.role === 1" type="primary">管理员</el-tag>
                <el-tag v-else type="success">编辑</el-tag>
            </template>
        </el-table-column>
        <el-table-column label="操作">
            <template #default="scope">
                <el-button plain @click="handleShow(scope.$index)" size="small">
                    编辑
                </el-button>
                <el-dialog v-model="centerDialogVisible[scope.$index]" title="用户信息" width="500" center>
                    <el-form ref="userFormRef" style="max-width: 600px" :model="userForm" :rules="userformrules"
                        label-width="auto">
                        <el-form-item label="用户名" prop="username">
                            <el-input v-model="userForm.username" />
                        </el-form-item>
                        <el-form-item label="密码" prop="password">
                            <el-input v-model="userForm.password" />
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
                    </el-form>
                    <template #footer>
                        <div class="dialog-footer">
                            <el-button @click="centerDialogVisible[scope.$index] = false">取消</el-button>
                            <el-button type="primary" @click="handleEdit(scope.$index, scope.row)">
                                确定
                            </el-button>
                        </div>
                    </template>
                </el-dialog>
                <el-popover :visible="visible[scope.$index]" placement="top" :width="180">
                    <p>您确定要删除吗？</p>
                    <div style="text-align: right; margin: 0">
                        <el-button size="small" text @click="visible[scope.$index] = false">取消</el-button>
                        <el-button size="small" type="primary" @click="handleDelete(scope.$index, scope.row)">
                            确定
                        </el-button>
                    </div>
                    <template #reference>
                        <el-button size="small" @click="visible[scope.$index] = true">删除</el-button>
                    </template>
                </el-popover>
            </template>
        </el-table-column>
    </el-table>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios';
import { ElMessage } from 'element-plus'
import { useDataStore } from "../../store/DataStore.js"
const tableData = ref([]);
//用一个响应式数组来存储每一行的显示控制信息，table表格在渲染页面的时候，是一行一行渲染的数据，
//所以在使用删除弹窗组件的时候，需要为每一行都设置一个变量来控制是否显示，
//这种写法可以防止出现当点击第一行的删除按钮时候，所有行的弹窗都显示出来
const visible = ref([]);
const centerDialogVisible = ref([])
const userFormRef = ref()
const userForm = ref({})
const userformrules = ref({
    username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
    password: [{ required: true, message: "请输入用户密码", trigger: "blur" }],
    introduction: [{ required: true, message: "请写个人简介", trigger: "blur" }],
})
const DataStore = useDataStore()
//挂载完成后，页面已经渲染出来了，此时立马执行onMounted钩子对应的回调函数，所以如果数据量大的话会出现一种情况：
//页面先加载出来，但是数据会等一下下才能加载出来
onMounted(
    () => {
        getTableData()
    }
)
//页面加载出来的回调
const getTableData = async () => {
    const res = await axios.get("/adminapi/user/list")
    tableData.value = res.data.data
    //保证第一次显示页面的时候弹窗都是关闭状态
    visible.value = new Array(tableData.value.length).fill(false)
    centerDialogVisible.value = new Array(tableData.value.length).fill(false)

}
//点击编辑按钮后的回调
const handleShow = async (index) => {
    //1.打开对话框
    centerDialogVisible.value[index] = true
    //2.从tableData（页面挂载完成就获得的信息）获取用户信息给userForm
    userForm.value = tableData.value[index]

}
//打开编辑对话框后，点击确定按钮执行的回调函数
const handleEdit = async (index, data) => {
    userFormRef.value.validate(
        async (valid) => {
            if (valid) {
                //1.更新数据
                const res = await axios.put(`/adminapi/user/list/${data._id}`, userForm.value)
                if (res.data.ActionType = "OK") {
                    ElMessage({
                        message: '成功更新数据!',
                        type: 'success',
                    })
                    //2.重新加载tableData
                    getTableData()
                    //3.关闭对话框
                    centerDialogVisible.value[index] = false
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
//点击确定删除按钮后的回调
const handleDelete = async (index, data) => {
    visible.value[index] = false
    await axios.delete(`/adminapi/user/list/${data._id}`)
    ElMessage.error({
        message: '您已成功删除！'
    })
    getTableData()
}

</script>