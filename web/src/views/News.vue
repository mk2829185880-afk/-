<template>
    <div class="container">
        <!--:style表示动态样式，并非html标签的静态属性-->
        <div class="news-header" :style="{ backgroundImage: `url(${NewsHeader})` }">
        </div>
        <div class="search">
            <!--这里的width是指相对于触发元素的宽度，这个弹出框的触发元素是输入框-->
            <el-popover title="检索结果" placement="bottom" width="50%" :visible="visible">
                <template #reference>
                    <!--blur是失去焦点触发的事件-->
                    <el-input v-model="searchText" class="input" placeholder="请输入新闻关键字" :prefix-icon="Search"
                        size="large" type="search" @input="selectData" @blur="visible = false" />
                </template>
                <div v-if="searchList.length">
                    <div v-for="item in searchList" class="search-item" @click="checkDetail(item._id)">
                        {{ item.title }}
                    </div>
                </div>
                <div v-else>
                    <el-empty description="暂无新闻" :image-size="50" />
                </div>
            </el-popover>
        </div>
        <div class="topnews">
            <el-row :gutter="20">
                <el-col :span="6" v-for="item in topList" :key="item._id">
                    <el-card shadow="hover" :body-style="{ padding: '2px' }" @click="checkDetail(item._id)">
                        <div class="image" :style="{ backgroundImage: `url(http://localhost:3000/${item.cover})` }">
                        </div>
                        <span>{{ item.title }}</span>
                        <div class="bottom">
                            {{ formatTime(item.editTime, 'YYYY年MM月DD日 HH:mm') }}
                        </div>
                    </el-card>
                </el-col>
            </el-row>
        </div>
        <el-tabs v-model="activeName" class="tabs">
            <el-tab-pane v-for="item in newsType" :key="item.category" :label="item.label" :name="item.category">
                <el-row :gutter="20">
                    <el-col :span="16">
                        <el-card v-for="everydata in sortList[item.category]" class="news-card" shadow="hover"
                            :body-style="{ padding: '2px', display: 'flex' }" @click="checkDetail(everydata._id)">
                            <div class="image"
                                :style="{ backgroundImage: `url(http://localhost:3000/${everydata.cover})` }">
                            </div>
                            <div class="news-info">
                                <span class="title">{{ everydata.title }}</span>
                                <div class="bottom">
                                    {{ formatTime(everydata.editTime, 'YYYY年MM月DD日 HH:mm') }}
                                </div>
                            </div>
                        </el-card>
                    </el-col>
                    <el-col :span="8">
                        <el-timeline>
                            <el-timeline-item v-for="(data, index) in sortList[item.category]" :key="index"
                                :timestamp="formatTime(data.editTime, 'YYYY年MM月DD日 HH:mm')"
                                @click="checkDetail(data._id)">
                                {{ data.title }}
                            </el-timeline-item>
                        </el-timeline>
                    </el-col>
                </el-row>
            </el-tab-pane>
        </el-tabs>
        <el-backtop />
    </div>
</template>
<script setup>
import NewsHeader from "../assets/newsheader.jpg"
import { Search } from '@element-plus/icons-vue'
import { ref, onMounted, computed } from 'vue'
import axios from 'axios'
import { formatTime } from '../../util/formattime'
import { useRouter } from 'vue-router'
const searchText = ref("")
const visible = ref(false)
const newsList = ref([])
const searchList = ref([])
const topList = ref([])
const activeName = ref("1")//默认绑定的第一个标签对应的name
const newsType = ref([
    {
        label: "最新动态",
        category: "1"
    },
    {
        label: "典型案例",
        category: "2"
    },
    {
        label: "通知公告",
        category: "3"
    }
])
const sortList = ref({})
onMounted(async () => {
    const res = await axios.get("/webapi/news/list")
    newsList.value = res.data.data
    topList.value = res.data.data.slice(0, 4)
    //遍历拿过来的所有新闻，并进行分类，分类后的对象为
    //{"1":[{},{}...],"2":[{}...],"3":[{}..]}
    //以新闻类别作为键，以每个类别所有新闻组成的数组作为值
    newsList.value.forEach((item) => {
        const category = String(item.category)
        if (!sortList.value[category]) {
            sortList.value[category] = []
        }
        sortList.value[category].push(item)
    })
})
const selectData = () => {
    visible.value = true
    //加if语句防止还没有输入内容就显示出所有内容
    if (searchText.value) {
        //filter方法会生成一个新数组，会遍历旧数据每条数据，来检查每条数据是否符合规则，将满足规则的数据加入到新数组里面
        searchList.value = newsList.value.filter((item) => item.title.includes(searchText.value))
    } else {
        searchList.value = []
    }

}
const router = useRouter()
const checkDetail = (newsid) => {
    router.push(`/newsdetail/${newsid}`)
    console.log(newsid)
}

</script>
<style scope lang="scss">
/*scope表示样式只对当前组件生效;lang="scss"表示用的是scss语法,是css的超集合*/
.container {
    position: relative;
}

.news-header {
    width: 100%;
    /*1.默认情况下子容器属性百分比是相对于父容器的宽shur度
    2.子容器设置了position: absolute，width: 100% 的基准会变：
    相对于最近的、设置了定位（position: relative/absolute/fixed）
    的祖先元素宽度（父元素的内容宽度 + 父元素的左右 padding）
    3.如果子容器设置了 position: fixed，width: 100%：相对于
    浏览器视口的宽度*/
    height: 580px;
    background-size: cover;
    /*：让背景图片等比例放大/缩小，直到图片能完全覆盖整个背景容器（不留任何空白）
    如果图片的宽高比和容器不一致，超出容器的部分会被裁剪掉：它没有固定优先高度或宽度，
    而是根据「图片宽高比」和「容器宽高比」的对比，自动选择缩放比例，
    让图片等比例放大 / 缩小到 “刚好能完全覆盖容器”，最终哪个维度超出容器，就裁剪哪个维度。*/
}

.search {
    position: absolute;
    top: 530px;
    width: 100%;
    text-align: center; //行方向上水平居中

    /*因为用的scss语法，所以允许这种容器的嵌套写法，相当于说让表单容器变成原来50%*/
    .input {
        width: 50%;
    }
}

.search-item {
    height: 50px;
    line-height: 50px;

    &:hover {
        background-color: aliceblue;
        color: red;
    }
}

.topnews {
    margin: 20px;

    /*整个容器元素的上外边距为20px*/
    .image {
        width: 100%;
        height: 200px;
        background-size: cover;
    }

    .bottom {
        font-size: 13px;
        color: gray;
    }
}

.tabs {
    .news-card {
        margin-bottom: 16px;


        // 左侧图片
        .image {
            width: 240px;
            height: 180px;
            flex-shrink: 0;
            //flex-shrink: 0 表示该元素在空间不足时不会缩小，会保持其原始尺寸，即使容器空间不够也不会被压缩
            //比如，缩小页面，这张图片大小也不会因为空间不足而改变大小
            background-size: cover;
            background-position: center;
            //设置背景图片的起始位置;center 表示背景图片在容器中水平垂直居中显示。
            //当图片尺寸与容器不一致时，会从中心位置开始显示。
            border-radius: 4px;
            //设置元素边框的圆角半径。
        }

        // 右侧文字区域
        .news-info {
            margin-left: 12px;
            display: flex;
            //当前元素设置为 弹性容器，其直接子元素自动变为弹性项目
            flex-direction: column;
            //设置弹性容器的主轴方向为垂直方向，设为 column 后，子元素会从上到下纵向排列
            justify-content: space-between;
            //这是一种对齐方式，space-between会使项目在主轴方向上两端对齐，
            //即第一个项目靠上，最后一个项目靠下，其余项目之间的间距相等。
            min-height: 90px; //与图片高度对齐,设置该容器最小高度，就算空间不足也依旧保持最小高度

            .title {
                transform: translateY(50px);
                //不影响弹性布局的情况下将该容器向下移动一段距离
                font-size: 30px;
                font-weight: 500; //字体宽度
                line-height: 1.4; //字体行间距
                color: #333;
            }

            .bottom {
                font-size: 13px;
                color: gray;
                margin-top: 8px;
            }
        }
    }
}
</style>