<template>
    <div style="border: 1px solid #ccc">
        <Toolbar style="border-bottom: 1px solid #ccc" :editor="editorRef" :defaultConfig="toolbarConfig"
            :mode="mode" />
        <Editor style="height: 300px; overflow-y: hidden;" v-model="valueHtml" :defaultConfig="editorConfig"
            :mode="mode" @onCreated="handleCreated" @onChange="handleEdit" />
    </div>
</template>

<script setup>
import '@wangeditor/editor/dist/css/style.css' // 引入 css
import { onBeforeUnmount, ref, shallowRef } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef()
// 内容 HTML
const valueHtml = ref('')
const toolbarConfig = {}
const editorConfig = { placeholder: '请输入内容...' }
const mode = 'default' // 或 'simple'
const handleCreated = (editor) => {
    editorRef.value = editor // 记录 editor 实例，重要！
}
//———————————————————————————上面是直接复制的，下面是根据实际情况写得逻辑———————————————————————————————
import { defineProps, defineEmits, watch } from 'vue'
const props = defineProps(["htmlData"])
//【这里要用watch的原因详见Questions.md】
//valueHtml.value=props.htmlData
watch(() => props.htmlData, (newVal) => {
    // 只有当新值有内容且和当前编辑器内容不一样时才赋值，避免死循环
    if (newVal !== undefined && newVal !== valueHtml.value) {
        valueHtml.value = newVal
    }
}, { immediate: true }) // immediate: true 表示组件初始化时也立即执行一次


const emit = defineEmits(["newsChange"])
//editor这个参数是怎么来的呢？
//wangEditor这个组件内部有自定义事件@on-change，并且触发这个事件的时候，
//它会将editor实例数据传递出来：写法就类似于emit("onChange", editor)
//所以在触发这个事件的时候，定义这个事件的组件会把editor实例数据传递过来交给该事件对应的回调函数
const handleEdit = (editor) => {
    // editor.getHtml() 是当前的 HTML 内容
    emit("newsChange", editor.getHtml())
}

// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
    const editor = editorRef.value
    if (editor == null) return
    editor.destroy()
})

</script>