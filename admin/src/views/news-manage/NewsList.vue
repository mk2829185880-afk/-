<template>
    <el-page-header content="新闻列表" icon="" title="新闻管理"></el-page-header>
    <el-table :data="tableData" style="width: 95%;margin-top: 30px;margin-left: auto; margin-right: auto;">
        <el-table-column prop="title" label="标题" width="180"></el-table-column>
        <el-table-column label="分类" width="180">
            <template #default="scope">
                <el-tag v-if="scope.row.category === 1" type="primary">最新动态</el-tag>
                <el-tag v-else-if="scope.row.category === 2" type="success">典型案例</el-tag>
                <el-tag v-else-if="scope.row.category === 3" type="warning">通知公告</el-tag>
            </template>
        </el-table-column>
        <el-table-column label="发布状态">
            <template #default="scope">
                <el-switch v-model="switchState[scope.row._id]" @click="handlePublish(scope.row, scope.$index)" />
            </template>
        </el-table-column>
        <el-table-column label="编辑时间">
            <template #default="scope">
                {{ formatTime(scope.row.editTime, 'YYYY-MM-DD') }}
            </template>
        </el-table-column>
        <el-table-column label="操作">
            <template #default="scope">
                <el-button circle :icon="Star" type="success" @click="handlePreview(scope.row)">
                </el-button>
                <el-button circle :icon="Edit" @click="handleEdit(scope.row)">
                </el-button>
                <el-button circle :icon="Delete" type="danger" @click="handleDelete(scope.row)">
                </el-button>
            </template>
        </el-table-column>
    </el-table>
    <!--预览对话框可以单独写，这样只会生成一个对话框实例，点击所有的预览按钮都共用这一个实例-->
    <el-dialog v-model="dialogVisible" title="预览新闻" width="1000" :before-close="handleClose"
        style="text-align: center;">
        <div>
            <h2 style="text-align: center;">{{ previewData.title }}</h2>
            <div style="font-size: 12px;color: gray;text-align: center;">{{ formatTime(previewData.editTime,
                'YYYY-MM-DD')
            }}</div>
            <el-divider />
            <div class="preview-content" v-html="previewData.content"></div>
        </div>
    </el-dialog>
    <el-dialog v-model="deleteVisible">
        <h2 style="text-align: center;">您确定删除该条数据吗？</h2>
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
//封装好的时间格式化函数，因为数据库里面存的是UTC字符串，想要显示在前端就需要对该字符串格式化
import { Star, Edit, Delete } from '@element-plus/icons-vue'
const tableData = ref([])
const previewData = ref({})//预览数据的存储，一般从接口哪来的数据会先给临时的一个响应式对象引用，后面通过临时的响应式对象可以直接用
const dialogVisible = ref(false)//控制预览数据（对话框）是否可见
const deleteData = ref({})
const deleteVisible = ref(false)//控制删除数据（对话框）是否可见
const switchState = ref({})//该数据用来存储每条新闻数据发布状态
onMounted(async () => {
    await getTableData()
})
const router = useRouter()//获取路由器实例方便跳转
const getTableData = async () => {
    const res = await axios.get("/adminapi/news/list")
    tableData.value = res.data.data
    //因为数据库里面的isPublish存储的是数字0和1，但是需要传递个el-switch组件的值应该是布尔值类型
    //其中一个解决方案就是从数据库拿到isPublish字段后，在挂载完成钩子直接遍历每一条新闻数据，拿出
    //该字段后进行判断，并将新闻数据的id和对应的开关状态（布尔值类型）存储到一个新的响应式对象中
    //【！【但是更高效的写法是获取到数据后就加一个字段或者修改isPublish类型，这里当作试用另外的方法了】！】
    tableData.value.forEach((item) => {
        if (item.isPublish == 0) {
            switchState.value[item._id] = false
            //switchState.value[item._id]其实是不常用的一种对象属性的写法，item._id是字符串类型的，所以这么写就是相当于对象.属性
        } else {
            switchState.value[item._id] = true
        }

    })
}
const handlePublish = async (data, index) => {
    //按钮双向绑定的是switchState对象中新闻信息id对应的布尔值，
    //数据走向：tableData中每个对象的isPublish字段——>switchState对象中每个对象的布尔值——>页面上的数据
    //所以页面上数据变化时候，tableData中每个对象的isPublish字段也应该跟着变
    if (switchState.value[data._id] === true) {
        tableData.value[index].isPublish = 1
    } else {
        tableData.value[index].isPublish = 0
    }
    const res = await axios.post("/adminapi/news/ispublish", { _id: data._id, isPublish: tableData.value[index].isPublish })
    if (res.data.ActionType = "OK") {
        if (tableData.value[index].isPublish = 1) {
            ElMessage({
                message: '您已成功发布！',
                type: 'success',
            })
        } else {
            ElMessage({
                message: '您已取消发布！',
                type: 'warning',
            })
        }
    }

}

const handlePreview = (data) => {
    previewData.value = data//确保了不同行点击预览按钮能把该行对应的数据信息交给临时响应式对象previewData
    dialogVisible.value = true
}
const handleEdit = (data) => {
    router.push(`/news-manage/editnews/${data._id}`)
}
const handleDelete = (data) => {
    deleteVisible.value = true
    deleteData.value = data
}

const confirmDelete = async () => {
    const res = await axios.delete(`/adminapi/news/list/${deleteData.value._id}`)
    if (res.data.ActionType === "OK") {
        ElMessage.error({
            message: '您已成功删除！'
        })
    }
    deleteVisible.value = false
    getTableData()
}


</script>
<style scoped>
:deep(.preview-content img) {
    max-width: 100%;
    height: auto;
    display: block;
}
</style>