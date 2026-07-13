const NewsServices = require("../../services/web/NewsServices");
const NewsController = {
  getList: async (req, res) => {
    const data = await NewsServices.getList();
    res.send({
      ActionType: "OK",
      data,
    });
  },
  getOne: async (req, res) => {
    const data = await NewsServices.getOne(req.params.id);
    res.send({
      ActionType: "OK",
      data: data[0],
    });
  },
  getTopList: async (req, res) => {
    const data = await NewsServices.getTopList(req.query.limit, req.params.id);
    res.send({
      ActionType: "OK",
      data: data,
    });
  },
};
module.exports = NewsController;
