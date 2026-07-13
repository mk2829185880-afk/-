import { defineStore } from "pinia";
export const useDataStore = defineStore("DataStore", {
  state() {
    return {
      collapse: false, //侧边栏折叠字段
      userinfo: {}, //用户信息字段
    };
  },
  persist: {
    key: "DataStore", // 存储在localStorage的键名（默认是storeId，这里和storeId一致）
    storage: localStorage, // 指定存储位置（默认就是localStorage，可显式声明）
    paths: ["collapse", "userinfo"], // 只持久化collapse字段（可选，确保只存需要的状态）
  },
});
