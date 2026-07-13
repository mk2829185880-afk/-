1.为什么刷新动态路由页面时候会出现空白呢？
原来的代码如下：
router.beforeEach((to, from, next) => {
if (to.name == "login") {
next();
} else {
if (localStorage.getItem("token")) {
ConfigRouter();
next();
} else {
next("/login");
}
}
});

解：当刷新动态路由页面时，先根据静态路由生成路由器实例，接着立即尝试根据 URL 匹配路由，此时动态路由在路由守卫里面写得（router.beforeEach）还没添加进去所以匹配失败，本次匹配已经确定没有可渲染的组件，随后执行路由守卫并添加动态路由，但添加动态路由后不会重新匹配路由，因此 <router-view/> 无内容，页面呈现空白。
解决方案就是当刷新页面匹配失败后，在路由守卫中添加代码重新进行导航, next({ ...to, replace: true })会浅拷贝目标路由信息，然后router.push（）重新走一遍导航：根据URL进行路由匹配 → beforeEach → 渲染

2.组件的封装以及父子组件的通信：
Upload组件和upload函数是通过Center组件拆分出来的，把这两个组件进行二次封装是因为Upload组件和upload函数后续会多次使用；
Upload组件已经独立于Center组件，所以后者想要使用前者的话，就需要进行通信。因为在页面中点击上传图标的时候，其实是对Upload组件在进行操作，当调用该组件的时候，我希望能够实现两件事：第一，需要当点击子组件（Upload）的时候，子组件接收到file.raw文件对象应该交给父组件；第二，为了能够使子组件正常显示头像，父组件应该把通过axios请求得到的、存储在DataStore中的avatar头像信息交给子组件；
第一件事的流程如下：当文件状态改变时，会执行handleChange回调函数，该函数会触发自定义事件（emit("mkchange", file.raw)——file.raw对象交给该自定义事件执行的回调函数），触发自定义事件后，就会执行自定义事件对应的回调函数（在父组件中），该回调函数中，会把子组件传递过来的file.raw对象保存下来。

3.组件的生命周期：
初始化（执行setup中的代码）——————挂载（执行渲染函数，进行渲染，就是将模板和数据结合在一起）,onMounted钩子对应的回调函数在挂载结束后立即执行——————更新（当数据更新的时候，由于响应式的存在，会重新执行渲染函数，但是只是局部更新）——————销毁（组件被移除的时候，或者刷新页面的时候）

4.插槽的使用：
当父组件想要控制一部分子组件的UI结构时，可以通过插槽来实现，比如UserList组件：这个组件中用到了表格组件，每一列想要展示的数据不是从数据库中直接拿出来的数据，所以会用到插槽，比如第二列想要得到的是用户头像，那就需要拿到用户头像地址并进行字符串拼接，要注意，子组件可以向父组件传递数据的：
<template #default="scope"></template>,这个就代表子组件向父组件传递了名为scope数据，它包含了每一行数据对应的对象的数据，所以可以直接scope.row.属性名来得到某个字段的数据，然后便可进行对数据进行一些操作

5.(1)NewsList.vue只需要一个变量便可以控制对话框是否显示，这是因为对话框位置<el-dialog> 放在表格外部，整个组件只有一个预览对话框。点击任何一行的预览按钮时，将对应行的数据赋值给 previewData，然后打开同一个对话框（dialogVisible = true），所以只需一个布尔值 dialogVisible 控制对话框的显示/隐藏。
(2)UserList.vue需要一个布尔值数组才可以控制对话框是否显示，这是因为<el-dialog> 放在表格的 <template #default="scope"> 内部，即每一行都渲染了一个独立的对话框实例。点击某行的编辑按钮时，需要只打开该行对应的对话框。如果使用单个布尔值，所有行的对话框会同时打开或关闭。必须为每一行维护一个独立的布尔值，因此使用数组centerDialogVisible，通过索引 scope.$index 分别控制每个对话框的状态。

6.当刷新页面的时候到底发生了什么事情呢？深入理解响应式？
（1）当刷新时，发生的事情是：浏览器会销毁当前的整个页面，清空所有的 JavaScript 内存和状态，重新请求并加载 index.html，浏览器会从头开始执行 main.js，随后重建 Vue 应用：main.js 里的 createApp(App).use(router).mount('#app') 会重新执行，路由器（Router）会根据当前的 URL 地址，重新匹配并挂载对应的页面组件。所以当点击刷新的时候，本质是和第一次加载一样的，相当于重启整个 Vue 应用
（2）为什么叫深入理解响应式呢？拿NewsEdit.vue举例子：<editor @newsChange="handleChange" :htmlData="newsForm.content" />
该组件在执行的时候，在执行onMounted钩子回调函数之前，就已经执行过一遍setup函数和html代码了，此时已经把newsForm.content传递给编辑器Editor组件（子组件）了，此时子组件收到一个空字符串，当父组件拿到接口数据后并为newsForm赋值后，由于响应式更新，会newsForm.content的更新，随之也会也会触发htmlData的更新；此时便有疑问：按照vue的响应式，不应该是htmlData更新的时候，所有用到htmlData的数据也应该跟着更新吗，所以我在Edit.vue组件中，如果直接写<valueHtml.value=props.htmlData>,那按说道理也会更新，但是实际上并不会更新，编辑器组件拿到的是空字符串，依旧不会显示数据，这是因为：
【组件初始化时】：父组件newsForm.content是空字符串 ""，子组件通过 defineProps 接收到 props.htmlData（此时也是 ""），代码执行到 valueHtml.value = props.htmlData。这行代码只执行了一次！ 此时 valueHtml 被成功赋值为空字符串。【接口请求完成后】:父组件 newsForm.value = res.data.data[0] 执行，newsForm.content 变成了从后端拿到的富文本字符串。Vue 的响应式系统生效，子组件的 props.htmlData 确实也更新了（变成了富文本字符串）。但是：valueHtml 还是当初的那个空字符串。因为 valueHtml.value = props.htmlData 这行代码不会因为 props.htmlData 变了就自己再跑一遍。
要注意：<script setup> 里的顶层代码（不在函数、钩子、watch 里的代码），确实只在组件初始化时执行一次；模板里的插值/指令 、计算属性 、监听器 (watch/watchEffect)、事件处理函数才会再数据变化时反复跑。
所以这里可以使用计算属性或者监听器来实现响应式更新

7.css？
在 CSS 布局的视角下，模板中出现的几乎所有标签（无论是原生的 HTML 元素如 <div>、<span>，还是 Element Plus 的组件如 <el-icon>、<el-dropdown>）最终都会被渲染成真实的 HTML 元素（比如 <div>、<i> 等）。因此，它们都可以被视为“容器”，你可以给它们设置 CSS 样式，包括使用 Flexbox 布局来控制其内部子元素的排列。
