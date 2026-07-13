const NewsModel = require("../../model/NewsModel");
const { ObjectId } = require("mongodb");
const NewsServices = {
  getList: async () => {
    return NewsModel.find({ isPublish: 1 }).sort({ editTime: -1 });
  },
  getOne: async (newsid) => {
    return NewsModel.find({ _id: new ObjectId(newsid) });
  },
  getTopList: async (limit, newsid) => {
    return NewsModel.find({ isPublish: 1, _id: { $ne: new ObjectId(newsid) } })
      .sort({ editTime: -1 })
      .limit(limit);
  },
};
module.exports = NewsServices;
