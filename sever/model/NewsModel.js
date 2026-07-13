//该文件把数据库里面的用户集合（表）抽象成对象模型方便直接在代码进行操作
const mongoose = require("mongoose");
const Schema = mongoose.Schema; //约束规则
const UserType = {
  title: String,
  content: String,
  category: Number,
  cover: String,
  isPublish: Number,
  editTime: Date,
};
const NewsModel = mongoose.model("new", new Schema(UserType));
module.exports = NewsModel;
