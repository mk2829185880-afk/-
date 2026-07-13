const ProductServices = require("../../services/web/ProductServices");
const ProductController = {
  getList: async (req, res) => {
    const data = await ProductServices.getList();
    res.send({ AcitionType: "OK", data });
  },
};
module.exports = ProductController;
