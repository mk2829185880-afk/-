const ProductModel = require("../../model/ProductModel");
const { ObjectId } = require("mongodb");
const ProductServices = {
  getList: () => {
    return ProductModel.find({});
  },
};
module.exports = ProductServices;
