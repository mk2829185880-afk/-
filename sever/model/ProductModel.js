const mongoose = require("mongoose");
const Schema = mongoose.Schema; //约束规则
const ProductType = {
  userid: String,
  title: String,
  introduction: String,
  detail: String,
  cover: String,
  editTime: Date,
};
const ProductModel = mongoose.model("product", new Schema(ProductType));
module.exports = ProductModel;
