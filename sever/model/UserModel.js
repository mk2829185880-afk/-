//该文件把数据库里面的用户集合（表）抽象成对象模型方便直接在代码进行操作
const mongoose = require("mongoose");
const Schema = mongoose.Schema; //约束规则
const UserType = {
  username: String,
  password: String,
  gender: Number,
  introduction: String,
  avatar: String,
  role: Number,
};
//mongoose.model是生成一个模型对象的方法，里面必传两个参数，第一个是集合名称，第二个是约束规则
//模型对应着数据库中集合（也就是表），创建好模型后，就能通过创建的模型对象的方法来对数据库的数据进行操作
//至于如何实现的不用关心，因为底层已经封装好了，只需要直接使用方法来实现
const UserModel = mongoose.model("user", new Schema(UserType));
module.exports = UserModel;
