# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

企业门户官网系统，三层架构：admin 管理后台 + web 前台 + Express 后端。三个子项目各自独立 `package.json`，无 monorepo 根配置。

## 启动命令

```bash
# 后端（端口 3000，需先启动 MongoDB）
cd sever && npm start          # node-dev 自动重启

# 管理后台（默认 5173）
cd admin && npm run dev        # rolldown-vite

# 前台网站（默认 5174）
cd web && npm run dev          # Vite 7
```

MongoDB 连接：`mongodb://localhost:27017/company-system`（在 `sever/bin/www` 中硬编码）。

## 技术栈

| 层 | 技术 |
|---|---|
| admin | Vue 3 (Composition API) + Element Plus + Pinia + Vue Router + wangEditor |
| web | Vue 3 (Composition API) + Element Plus + Pinia + Vue Router + NProgress |
| server | Express 4.16 + Mongoose 9 + JWT + Multer |

全 JS，无 TypeScript。样式用 Sass (SCSS)。admin 用 rolldown-vite，web 用标准 Vite 7。

## 项目结构

```
F-project/
├── admin/                  # 管理后台 (Vue 3 SPA)
│   ├── src/
│   │   ├── views/          # Login, MainBox, Center, HomePage, news-manage/*, product-manage/*, user-manage/*
│   │   ├── components/     # SiderMenu, TopHeader, Editor (wangEditor 封装), Upload
│   │   ├── router/         # index.js (守卫 + 动态路由), config.js (路由表)
│   │   └── store/          # DataStore.js (Pinia + persistedstate)
│   ├── util/               # axios.config.js (拦截器), formattime.js, upload.js
│   └── vite.config.js      # proxy /adminapi, /webapi → localhost:3000
├── web/                    # 前台网站 (Vue 3 SPA)
│   ├── src/
│   │   ├── views/          # Home, News, NewsDetail, Product
│   │   ├── components/     # Navbar
│   │   ├── router/         # index.js (history 模式 + NProgress)
│   │   └── store/          # counter.js (示例)
│   └── vite.config.js      # proxy 同 admin
└── sever/                  # Express 后端
    ├── bin/www             # 入口：HTTP server + MongoDB 连接
    ├── app.js              # Express 配置 + JWT 中间件 + 路由挂载
    ├── routes/             # admin/(User|News|Product)Router, web/(News|Product)Router
    ├── controllers/        # admin/(User|News|Product)Controller, web/(News|Product)Controller
    ├── services/           # admin/(User|News|Product)Services, web/(News|Product)Services
    ├── model/              # UserModel, NewsModel, ProductModel (Mongoose)
    ├── util/JWT.js         # jsonwebtoken 封装，密钥 "mk大帅哥"，过期 1000s
    └── public/             # 静态资源 + multer 上传目录
```

## 架构要点

### 认证流
1. 登录 `POST /adminapi/user/login` → 服务端返回 token（响应头 `Authorization` + 响应体 `UserInfo`）
2. admin Axios 请求拦截器自动附加 `Bearer token`；响应拦截器在 401 时清 token 并跳转 `/login`
3. `app.js` 对所有 `/adminapi/*` 路径做 JWT 校验（登录接口除外），每次校验通过后返回新 token 续期
4. `/webapi/*` 路径无认证，直接放行

### 路由
- **admin**：hash 模式 (`createWebHashHistory`)；`/login` 和 `/mainbox` 是根路由，其余页面作为 `mainbox` 的子路由动态添加；`meta.role: [1]` 限制仅管理员可访问用户管理
- **web**：history 模式 (`createWebHistory`)；首页 `/`、`/news`、`/newsdetail/:id`、`/product`

### 数据隔离
- **Product** 有用户隔离：`ProductServices` 所有操作带 `userid`（从 JWT payload 取）
- **News** 无用户隔离：所有用户看到全部新闻（已知问题，见 `Bug.md`）

### 文件上传
Multer 接收 `file` 字段，文件存到 `public/(avataruploads|newsuploads|productuploads)/`，路径写回数据库。admin `util/upload.js` 将表单数据封装为 `FormData` 以 `multipart/form-data` 发送。

### 响应规范
- 成功：`{ ActionType: "OK", data: ... }` 或 `{ ActionType: "OK", UserInfo: {...} }`
- 失败：`{ code: "-1", error: "..." }` 或 HTTP 401

### admin/web 共享代码
两个前端各自有 `util/formattime.js`（dayjs UTC→北京时间格式化），未抽成公共包。admin 的 `util/` 在 `src/` 外部。

## API 速查

### Admin (`/adminapi`，需认证)
| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/user/login` | 登录（无认证） |
| POST | `/user/upload` | 更新个人信息（含头像） |
| POST | `/user/add` | 添加用户 |
| GET | `/user/list` | 用户列表 |
| DELETE | `/user/list/:id` | 删除用户 |
| PUT | `/user/list/:id` | 编辑用户 |
| POST | `/news/add` | 添加新闻 |
| GET | `/news/list` | 新闻列表（全部） |
| GET | `/news/list/:id` | 单条新闻 |
| POST | `/news/list/:id` | 编辑新闻 |
| POST | `/news/ispublish` | 切换发布状态 |
| DELETE | `/news/list/:id` | 删除新闻 |
| POST | `/product/list` | 添加产品 |
| GET | `/product/list` | 产品列表（当前用户） |
| POST | `/product/list/:id` | 编辑产品 |
| DELETE | `/product/list/:id` | 删除产品 |

### Web (`/webapi`，公开)
| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/news/list` | 已发布新闻列表（按时间倒序） |
| GET | `/news/list/:id` | 新闻详情 |
| GET | `/news/toplist/:id` | 侧边栏推荐（排除当前，取 top N） |
| GET | `/product/list` | 产品列表（全部） |
