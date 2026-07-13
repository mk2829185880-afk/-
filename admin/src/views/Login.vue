<template>
    <!-- 配置粒子展示 -->
    <Particles id="tsparticles" :particlesInit="particlesInit" :options="options" />
    <!-- 表单组件也是一个对象，里面封装好了一些操作并且提供了一些API(属性和方法可以直接使用)；表单组件里面的每条item组件也是一个对象 -->
    <!--1.页面初始化时，会触发单向绑定，自定义的loginFrom响应式对象和loginrules响应式对象绑定表单，并且表单实例会交给loginFormRef-->
    <!--2.用户输入内容会触发双向绑定，el-form-item里面的prop指定了这个条目要校验的model（整个表单组件属性）里面的哪个键，而el-input中v-model直接指定了双向绑定的数据-->
    <div class="formContainer">
        <h3>企业门户网站管理系统</h3>
        <el-form ref="loginFormRef" :model="loginForm" :rules="loginrules" style="max-width: 600px" status-icon
            label-width="auto" class="loginform">
            <el-form-item label="用户名" prop="username">
                <el-input v-model="loginForm.username" autocomplete="off" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
                <el-input v-model="loginForm.password" type="password" autocomplete="off" />
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="submitForm()">
                    提交
                </el-button>
            </el-form-item>
        </el-form>
    </div>

</template>

<script setup>
import { loadSlim } from "tsparticles-slim"
import { ref } from "vue";
import { useRouter } from "vue-router";
import axios from 'axios';
import { useDataStore } from "../store/DataStore";
//表单组件的引用
const loginFormRef = ref()
//表单数据对象
const loginForm = ref({
    username: "",
    password: ""
})
//表单数据验证规则
const loginrules = ref({
    username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
    password: [{ required: true, message: "请输入密码", trigger: "blur" }]
})
//提交表单后的触发事件
const router = useRouter()//获得路由器实例
const DataStore = useDataStore()//获得共享数据仓库
const submitForm = () => {
    //.validate() 是表单组件自带的验证方法，布尔值valid存储验证结果
    loginFormRef.value.validate((valid) => {
        if (valid) {
            axios.post('/adminapi/user/login', loginForm.value)
                .then(res => {
                    if (res.data.ActionType == "OK") {
                        //成功登录后把用户信息放到pinia可以直接展示到【首页】页面
                        console.log(res.data.UserInfo)
                        DataStore.userinfo = res.data.UserInfo
                        router.push("/index")
                    } else {
                        alert("您的用户名密码不匹配！")
                    }
                })

        }
        else { alert("请输入用户名和密码") }
    })


}
//配置particles(粒子)
const options = {
    background: {
        color: {
            value: "#2d3a4b"
        }
    },
    fpsLimit: 120,
    interactivity: {
        events: {
            onClick: {
                enable: true,
                mode: "push"
            },
            onHover: {
                enable: true,
                mode: "repulse"
            },
            resize: true
        },
        modes: {
            bubble: {
                distance: 400,
                duration: 2,
                opacity: 0.8,
                size: 40
            },
            push: {
                quantity: 4
            },
            repulse: {
                distance: 200,
                duration: 0.4
            }
        }
    },
    particles: {
        color: {
            value: "#66CCFF"
        },
        links: {
            color: "#ffffff",
            distance: 150,
            enable: true,
            opacity: 0.5,
            width: 1
        },
        collisions: {
            enable: true
        },
        move: {
            direction: "none",
            enable: true,
            outMode: "bounce",
            random: false,
            speed: 6,
            straight: false
        },
        number: {
            density: {
                enable: true,
                area: 800
            },
            value: 80
        },
        opacity: {
            value: 0.5
        },
        shape: {
            type: "circle"
        },
        size: {
            random: true,
            value: 5
        }
    },
    detectRetina: true
};
// 配置粒子变换函数
const particlesInit = async (engine) => {
    await loadSlim(engine)
}
</script>

<style lang="scss" scoped>
.formContainer {
    width: 500px;
    height: 300px;
    position: fixed;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    background: rgba($color: #000000, $alpha: 0.5);
    color: white;
    text-align: center;
    padding: 20px;

    h3 {
        font-size: 30px;
    }

    .loginform {
        margin-top: 20px;
    }
}

// 设置深度选择(选择唯一属性,修改样式)
::v-deep .el-form-item__label {
    color: white;
}
</style>
