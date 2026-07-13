import axios from "axios";
//请求拦截器（发送请求前都在响应头里面加上token）
axios.interceptors.request.use(
  function (config) {
    const token = localStorage.getItem("token");
    config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);
//响应拦截器
//响应回来后，判断是否返回token
//（1）返回了token的话，把token保存
//（2）没返回token，是因为token过期了，返回的401错误，处理错误
axios.interceptors.response.use(
  function (response) {
    const { authorization } = response.headers;
    if (authorization) {
      localStorage.setItem("token", authorization);
    }
    return response;
  },
  //何时执行第二个函数呢？当请求返回的状态码是4或者5开头的时候，才会执行该函数；但是res.send默认返回的状态码是2开头的，如200
  function (error) {
    const { status } = error.response;
    if (status === 401) {
      localStorage.removeItem("token");
      window.location.href = "#/login";
    }
    return Promise.reject(error);
  },
);
