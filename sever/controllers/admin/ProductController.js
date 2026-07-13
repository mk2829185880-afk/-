const ProductServices = require("../../services/admin/ProductServices");
const { ObjectId } = require("mongodb");
const JWT = require("../../util/JWT");
const ProductController = {
  addProduct: async (req, res) => {
    const insertData = req.body;
    if (req.file) {
      insertData.cover = `productuploads/${req.file.filename}`;
    }
    const token = req.headers["authorization"].split(" ")[1];
    const payload = JWT.verify(token);
    //解析字符串以获得每个用户的userid，要注意verify方法如果解码成功的话返回的是一个对象
    //包含生成token时添加的value这个对象，在这个对象基础上再加上Iat和exp两个属性
    //样式如：{ id: '69a2559d55508e21623ecdbb', iat: 1772465009, exp: 1772466009 }
    insertData.userid = payload.id;
    insertData.editTime = new Date();
    await ProductServices.addProduct(insertData);
    res.send({
      ActionType: "OK",
    });
  },
  getProduct: async (req, res) => {
    const token = req.headers["authorization"].split(" ")[1];
    const payload = JWT.verify(token);
    const result = await ProductServices.getProduct(payload.id);
    res.send({
      ActionType: "OK",
      data: result,
    });
  },
  deleteProduct: async (req, res) => {
    const token = req.headers["authorization"].split(" ")[1];
    const payload = JWT.verify(token);
    await ProductServices.deleteProduct(payload.id, req.params.id);
    res.send({
      ActionType: "OK",
    });
  },
  updateProduct: async (req, res) => {
    const token = req.headers["authorization"].split(" ")[1];
    const payload = JWT.verify(token);
    updateData = req.body;
    if (req.file) {
      //ProductRouter会把发送过来的产品表单分成两个部分：file一个部分存在req.file,其他字段存在req.body，所有属性都有对应的值
      //如果req.file有值，那就更新cover字段
      updateData.cover = `productuploads/${req.file.filename}`;
    }
    await ProductServices.updateProduct(payload.id, req.params.id, updateData);
    res.send({
      ActionType: "OK",
    });
  },
};
module.exports = ProductController;
