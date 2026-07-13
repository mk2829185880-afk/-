# 企业门户官网系统（简易版）

一个基于 Vue 3 + Express + MongoDB 的三层架构企业门户网站系统，包含**前台展示**、**后台管理**和 **RESTful API 后端**。

---

## 项目架构

```
┌─────────────────────────────────────────────────────────┐
│                    前台网站 (web)                         │
│              Vue 3 + Element Plus + Vite                 │
│              端口 5174 · 无需登录                         │
│       首页 / 新闻中心 / 新闻详情 / 产品与服务               │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP /webapi/*
                         ▼
┌─────────────────────────────────────────────────────────┐
│                  Express 后端 (sever)                     │
│               Express 4 + Mongoose + JWT                 │
│                     端口 3000                             │
│           /webapi/* (公开) · /adminapi/* (需认证)          │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP /adminapi/*
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   管理后台 (admin)                        │
│              Vue 3 + Element Plus + Vite                 │
│              端口 5173 · 需登录认证                        │
│        新闻管理 / 产品管理 / 用户管理 / 个人中心            │
└─────────────────────────────────────────────────────────┘
```

---

## 功能详情

### 前台网站

面向公众访问的企业门户，无需登录。

#### 首页
- 全屏图片轮播展示企业形象，支持手动切换
- 居中叠加品牌标语 "互联网+时代"

#### 新闻中心
- **搜索功能**：输入关键词实时过滤新闻标题，结果以下拉弹窗展示
- **置顶推荐**：展示最新 4 条新闻卡片（封面图 + 标题 + 时间）
- **分类标签页**：最新动态 / 典型案例 / 通知公告，三个分类独立展示
- **双栏布局**：左侧卡片列表 + 右侧时间轴，两种视图同步展示
- **新闻详情**：富文本正文渲染（v-html），侧边栏推荐 "最近新闻"（Top 3）
- 详情页内点击侧边栏推荐可直接切换，Vue Router 参数监听自动刷新
- 页面切换 NProgress 进度条，右下角返回顶部按钮

#### 产品与服务
- 纵向全屏轮播展示产品
- 半透明信息卡片浮于封面图之上，展示产品名称、简介、详细描述
- 无产品时自动显示空状态提示

---

### 管理后台

系统管理员和编辑人员登录后使用的后台系统。

#### 登录
- 粒子动画登录页面（tsParticles 粒子特效，支持点击/悬停交互）
- 用户名 + 密码表单验证
- 认证后 JWT Token 存储到 localStorage，Pinia 持久化用户信息

#### 首页仪表盘
- 分时段问候语（早上好 / 下午好 / 晚上好）+ 用户头像
- 双轮播展示公司全部产品，不同播放间隔营造视觉层次

#### 新闻管理
- **新闻列表**：表格展示全部新闻，彩色标签区分分类，开关控制发布/下架
- **添加新闻**：标题 + wangEditor 富文本编辑器 + 分类选择 + 封面图上传
- **编辑新闻**：回填已有数据，支持内容修改和封面替换
- **新闻预览**：弹窗渲染完整富文本内容，图片自适应宽度
- **删除新闻**：确认弹窗后删除

#### 产品管理
- **产品列表**：表格展示，支持编辑弹窗和删除确认
- **添加产品**：产品名称 + 摘要 + 详情 + 产品图片
- 产品按当前登录用户隔离，只显示自己创建的产品

#### 用户管理（仅管理员可见）
- **用户列表**：表格展示用户名、头像、角色（管理员/编辑）
- **添加用户**：设置用户名、密码、角色、性别、个人简介、头像
- **编辑用户**：行内弹窗修改用户信息
- **删除用户**：Popover 确认后删除
- 角色权限控制：菜单项 `v-if` + 路由 `meta.role` 双重守卫

#### 个人中心
- 个人信息卡片（头像 + 角色标签 + 用户名）
- 编辑个人资料：用户名、性别、个人简介、头像上传
- 更新后 Pinia store 实时同步

#### 布局与导航
- 侧边栏菜单（支持折叠），当前路由高亮
- 顶栏：折叠按钮 + 系统标题 + 欢迎语 + 用户下拉菜单（个人中心 / 退出）
- 退出时清除 Token 和用户状态，跳转登录页
- 404 页面兜底

---

## 技术栈

| 层 | 技术 |
|---|---|
| admin 前端 | Vue 3 (Composition API `<script setup>`) · Element Plus · Pinia · Vue Router (Hash 模式) · wangEditor · tsParticles · Axios · SCSS · rolldown-vite |
| web 前端 | Vue 3 (Composition API) · Element Plus · Pinia · Vue Router (History 模式) · NProgress · Axios · SCSS · Vite 7 |
| 后端 | Express 4 · Mongoose 9 · JWT (jsonwebtoken) · Multer · Morgan |
| 数据库 | MongoDB (`company-system`) |
| 工具 | dayjs (时间格式化) · pinia-plugin-persistedstate (状态持久化) |

---

## 项目结构

```
F-project/
├── admin/                       # 管理后台 SPA
│   ├── src/
│   │   ├── views/               # 页面组件
│   │   │   ├── Login.vue        # 登录页
│   │   │   ├── MainBox.vue      # 主布局（侧边栏 + 顶栏 + 内容区）
│   │   │   ├── homepage/        # 首页仪表盘
│   │   │   ├── center/          # 个人中心
│   │   │   ├── news-manage/     # 新闻管理（添加/编辑/列表）
│   │   │   ├── product-manage/  # 产品管理（添加/列表）
│   │   │   ├── user-manage/     # 用户管理（添加/列表，仅管理员）
│   │   │   └── notfound/        # 404 页面
│   │   ├── components/          # 公共组件
│   │   │   ├── mainbox/         # SiderMenu + TopHeader
│   │   │   ├── editor/          # wangEditor 富文本编辑器封装
│   │   │   └── upload/          # 图片上传组件
│   │   ├── router/              # 路由配置 + 导航守卫
│   │   └── store/               # Pinia 状态管理
│   └── util/                    # axios 拦截器 · 时间格式化 · 上传工具
├── web/                         # 前台网站 SPA
│   ├── src/
│   │   ├── views/               # Home / News / NewsDetail / Product
│   │   ├── components/          # Navbar 导航栏
│   │   ├── router/              # History 模式路由 + NProgress
│   │   └── store/               # Pinia Store
│   └── util/                    # 时间格式化工具
└── sever/                       # Express 后端
    ├── bin/www                  # 入口 · HTTP Server · MongoDB 连接
    ├── app.js                   # Express 配置 · 中间件 · 路由挂载
    ├── routes/                  # admin/ web/ 路由
    ├── controllers/             # 控制器层
    ├── services/                # 服务层（数据库操作）
    ├── model/                   # Mongoose 数据模型
    ├── util/                    # JWT 工具
    └── public/                  # 静态资源 + 上传文件目录
```

---

## 快速开始

### 环境要求

- Node.js ≥ 18
- MongoDB ≥ 6.0（默认连接 `mongodb://localhost:27017/company-system`）

### 1. 启动 MongoDB

```bash
mongod --dbpath <你的数据目录>
```

### 2. 启动后端

```bash
cd sever
npm install
npm start        # node-dev 热重启，端口 3000
```

### 3. 启动管理后台

```bash
cd admin
npm install
npm run dev      # 端口 5173
```

### 4. 启动前台网站

```bash
cd web
npm install
npm run dev      # 端口 5174
```

访问地址：
- 前台网站：http://localhost:5174
- 管理后台：http://localhost:5173
- 后端 API：http://localhost:3000

---

## API 参考

> 完整接口列表见 [CLAUDE.md](./CLAUDE.md)

### 认证方式

管理端接口（`/adminapi/*`）需在请求头附带 `Authorization: Bearer <token>`。登录接口除外。

Token 通过 `POST /adminapi/user/login` 获取，有效期 1000 秒，每次请求自动续期。

### 响应规范

| 场景 | 格式 |
|---|---|
| 成功 | `{ ActionType: "OK", data: ... }` 或 `{ ActionType: "OK", UserInfo: {...} }` |
| 失败 | `{ code: "-1", error: "..." }` 或 HTTP 401 |

### 管理端 API（需认证）

#### 用户模块
| 方法 | 路径 | 说明 | 权限 |
|---|---|---|---|
| POST | `/adminapi/user/login` | 登录 | 无 |
| POST | `/adminapi/user/upload` | 更新个人信息（含头像） | 所有用户 |
| POST | `/adminapi/user/add` | 添加用户 | 管理员 |
| GET | `/adminapi/user/list` | 用户列表 | 管理员 |
| PUT | `/adminapi/user/list/:id` | 编辑用户 | 管理员 |
| DELETE | `/adminapi/user/list/:id` | 删除用户 | 管理员 |

#### 新闻模块
| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/adminapi/news/add` | 添加新闻 |
| GET | `/adminapi/news/list` | 新闻列表（全部） |
| GET | `/adminapi/news/list/:id` | 单条新闻 |
| POST | `/adminapi/news/list/:id` | 编辑新闻 |
| POST | `/adminapi/news/ispublish` | 切换发布状态 |
| DELETE | `/adminapi/news/list/:id` | 删除新闻 |

#### 产品模块
| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/adminapi/product/list` | 添加产品 |
| GET | `/adminapi/product/list` | 产品列表（当前用户） |
| POST | `/adminapi/product/list/:id` | 编辑产品 |
| DELETE | `/adminapi/product/list/:id` | 删除产品 |

### 前台 API（公开）

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/webapi/news/list` | 已发布新闻列表（按时间倒序） |
| GET | `/webapi/news/list/:id` | 新闻详情 |
| GET | `/webapi/news/toplist/:id` | 侧边栏推荐（排除当前，取 Top N） |
| GET | `/webapi/product/list` | 产品列表 |

---

## 权限模型

| 角色 | 值 | 权限 |
|---|---|---|
| 管理员 | `role: 1` | 全部功能：新闻管理 + 产品管理 + **用户管理** |
| 编辑 | `role: 0` 或其他 | 新闻管理 + 产品管理（无用户管理菜单） |

权限在前端通过侧边栏 `v-if` 和路由 `meta.role` 双重控制。产品数据按当前登录用户隔离。

---

## 已知问题

详见 [Bug.md](./Bug.md)，主要问题包括：

- 新闻模块未设置用户界限，所有用户可查看/操作全部新闻
- 新闻发布状态切换反馈不准确
- 新闻编辑时分类和封面遮挡问题（z-index）
- 图片居中样式在编辑预览和前台详情页不一致
- 产品轮播部分图片无法显示，样式待优化
- JWT 密钥硬编码在源码中（`sever/util/JWT.js`）
- 集合名称不规范（NewsModel 创建为 `new` 集合）

---

## License

本项目仅用于学习和展示目的。
