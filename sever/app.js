var createError = require("http-errors");
var express = require("express"); //引入express（第三方包）模块，用来编写后端服务器程序
var path = require("path"); //引入node内置的模块，用来处理路径
var cookieParser = require("cookie-parser"); //引入中间件，用来解析请求头中的cookie数据
var logger = require("morgan");
//var indexRouter = require("./routes/index"); //引入模块，包含根路径“/”路由处理逻辑
//var usersRouter = require("./routes/users"); //引入模块，包含路径“/users”路由处理逻辑
const UserRouter = require("./routes/admin/UserRouter");
const NewsRouter = require("./routes/admin/NewsRouter");
const ProductRouter = require("./routes/admin/ProductRouter");
const WebNewsRouter = require("./routes/web/NewsRouter");
const WebProductRouter = require("./routes/web/ProductRouter");
const JWT = require("./util/JWT");
var app = express(); //创建一个服务器应用实例

//设置模板文件的存放目录和模板引擎，配置好后，可以直接用res.render()来渲染并返回模板和数据给前端，对于前后端分离项目可有可无
//服务端渲染的项目是相当于后端负责渲染工作，也就是后端写好的数据直接发到浏览器渲染就行了，所以后端会把html代码和动态数据结合起来写好直接发送给前端
//客户端渲染的项目基本上是前后端分离的项目，前端负责渲染工作，来设置页面怎么渲染
// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "jade");

app.use(logger("dev"));
app.use(express.json()); //注册中间件用来解析请求体中的json数据
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser()); //该中间件解析请求头中的Cookie
app.use(express.static(path.join(__dirname, "public"))); //该中间件将根目录的public文件夹设置为静态资源，该文件夹文件可以直接通过URL访问文件
//app.use("/", indexRouter);
//app.use("/users", usersRouter);
app.use(WebNewsRouter);
app.use(WebProductRouter);
app.use((req, res, next) => {
  //1.[用户第一次登陆时没有token]
  //需要验证用户名密码后再决定是否返回token
  //所以客户端请求登陆接口的时候不应该验证token
  if (req.url === "/adminapi/user/login") {
    next();
    return; //return会终止当前中间件的执行
  }
  //2.[除了用户登陆请求以外，其他所有请求在调用接口前都需要验证token]
  const token = req.headers["authorization"].split(" ")[1];
  //req.headers["authorization"]是调用req.headers的属性，该属性值为字符串类型，可以直接用String方法
  //3.[有token时候，验证token是否过期，过期返回401错误，没过期则生成新token，next（）]
  if (token) {
    const verifyresult = JWT.verify(token);
    if (verifyresult) {
      const newToken = JWT.generate(
        {
          id: verifyresult.id,
        },
        "1000s",
      );
      //对于同一个用户而言，生成新的token时，放进去的数据都是同一个用户的_id
      res.header("Authorization", newToken);
      next();
    } else {
      res.status(401).send({ errCode: "-1", errorInfo: "token过期" });
    }
  }
});
app.use(UserRouter);
app.use(NewsRouter);
app.use(ProductRouter);
//当路由路径都不匹配的时候会执行错误处理逻辑
app.use(function (req, res, next) {
  next(createError(404));
});
//全局错误处理中间件
app.use(function (err, req, res, next) {
  console.error("发生错误：", err); // 在控制台打印完整错误堆栈
  res.status(err.status || 500).json({
    code: -1,
    message: err.message,
    stack: req.app.get("env") === "development" ? err.stack : undefined,
  });
});
process.on("uncaughtException", (err) => {
  console.error("未捕获的异常:", err);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("未处理的 Promise 拒绝:", reason);
});
module.exports = app;
