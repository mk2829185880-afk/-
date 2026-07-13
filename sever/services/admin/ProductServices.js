const ProductModel = require("../../model/ProductModel");
const { ObjectId } = require("mongodb");
const ProductServices = {
  addProduct: (insertData) => {
    return ProductModel.create(insertData);
  },
  getProduct: (userid) => {
    return ProductModel.find({ userid });
  },
  deleteProduct: (userid, productid) => {
    return ProductModel.deleteOne({ userid, _id: new ObjectId(productid) });
  },
  updateProduct: (userid, productid, updateData) => {
    return ProductModel.updateOne(
      { userid, _id: new ObjectId(productid) },
      updateData,
    );
  },
};
module.exports = ProductServices;
