<script setup>
</script>
<template>
  <!--Vue Router的工作机制是：根据URL（网址输入或者routerlink）来匹配路由表，找到对应组件将其渲染到 <router-view>
      当输入网址时，在index.js中通过静态配置好的两个路由会直接渲染到routerlink对应的位置-->
  <router-view></router-view>
</template>

<style lang="scss">
/* 全局样式*/
//控制html和body这两个容器的样式，就是相当于取消了自带的边距
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}

/*
<html>
  <body>
  </body>
</html>*/
// （id="app" 的元素）#app 容器也占满父元素（即 <body>）的宽度和高度
#app {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>
