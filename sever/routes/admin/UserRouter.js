//该文件负责写用户相关路由，只根据不同的请求匹配不同的处理方式，具体怎么处理的并不会显示在这一层
const express = require("express");
const UserRouter = express.Router();
const UserController = require("../../controllers/admin/UserControllers");
const multer = require("multer"); //引入图片上传multer模块
const upload = multer({ dest: "public/avataruploads/" }); //创建一个multer实例，它可以解析请求体，分离文件和普通字段
//res和req是客户端发送请求，服务器端对应路由接受到请求后创建的两个对象，当请求结束后，这两个对象就消失
//在服务器端写路由时，第二个参数可以是函数引用，当客户端的请求匹配后，express框架会自动创建res和req对象
//然后把这两个对象传递给这个函数引用的函数，所以该函数引用指向的函数可以直接使用res和req
UserRouter.post("/adminapi/user/login", UserController.login);
UserRouter.post(
  "/adminapi/user/upload",
  upload.single("file"), //这个方法会把请求数据对象中名为file字段的文件数据截取出来，将其保存到配置好的资源目录下面
  //所以二进制文件数据是存在public目录下而非数据库中
  UserController.upload,
);
UserRouter.post(
  "/adminapi/user/add",
  upload.single("file"),
  UserController.add,
);
//下面是restful风格写法的接口，要有一个意识：当请求发过来匹配路由的时候：是同时匹配方法和路径的，二者缺一不可
UserRouter.get("/adminapi/user/list", UserController.getList);
UserRouter.delete("/adminapi/user/list/:id", UserController.delList);
UserRouter.put("/adminapi/user/list/:id", UserController.putList);

module.exports = UserRouter;
