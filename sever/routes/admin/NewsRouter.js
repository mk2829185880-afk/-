const express = require("express");
const NewsRouter = express.Router();
const multer = require("multer");
const upload = multer({ dest: "public/newsuploads/" });
const NewsController = require("../../controllers/admin/NewsController");
NewsRouter.post(
  "/adminapi/news/add",
  upload.single("file"),
  NewsController.addNews,
);
NewsRouter.get("/adminapi/news/list", NewsController.getList);
NewsRouter.get("/adminapi/news/list/:id", NewsController.getList);
//查询一条新闻数据和查询所有新闻数据的两个接口用的同一个controller层，但是用不同的services层
NewsRouter.post(
  "/adminapi/news/list/:id",
  upload.single("file"),
  NewsController.updateList,
);
NewsRouter.post("/adminapi/news/ispublish", NewsController.handlePublish);
NewsRouter.delete("/adminapi/news/list/:id", NewsController.deleteList);
module.exports = NewsRouter;
