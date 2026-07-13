const NewsServices = require("../../services/admin/NewsServices");
const NewsController = {
  addNews: async (req, res) => {
    const { title, content, category, isPublish, cover } = req.body;
    const insertData = {
      title,
      content,
      cover,
      category: Number(category),
      isPublish: Number(isPublish),
      editTime: new Date(),
    };
    if (req.file) {
      insertData.cover = `newsuploads/${req.file.filename}`;
    }
    await NewsServices.addNews(insertData);
    res.send({
      ActionType: "OK",
    });
  },
  getList: async (req, res) => {
    const data = await NewsServices.getList({ _id: req.params.id });
    res.send({
      ActionType: "OK",
      data,
    });
  },
  handlePublish: async (req, res) => {
    await NewsServices.handlePublish({ ...req.body, editTime: new Date() });
    res.send({
      ActionType: "OK",
    });
  },
  deleteList: async (req, res) => {
    await NewsServices.deleteList({ _id: req.params.id });
    res.send({
      ActionType: "OK",
    });
  },
  updateList: async (req, res) => {
    const { title, content, category, isPublish } = req.body;
    const updateData = {
      _id: req.params.id,
      title,
      content,
      category: Number(category),
      isPublish: Number(isPublish),
      editTime: new Date(),
    };
    if (req.file) {
      updateData.cover = `newsuploads/${req.file.filename}`;
    }
    await NewsServices.updateList(updateData);
    res.send({
      ActionType: "OK",
    });
  },
};
module.exports = NewsController;
