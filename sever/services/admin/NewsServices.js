const NewsModel = require("../../model/NewsModel");
const { ObjectId } = require("mongodb");
const NewsServices = {
  addNews: async (insertData) => {
    return NewsModel.create(insertData);
  },
  getList: async ({ _id }) => {
    return _id
      ? NewsModel.find({ _id: new ObjectId(_id) })
      : NewsModel.find({});
    //不同接口调用的同一个controller层，说明req和res处理逻辑可以一样
    //但是调用的不同的Services层（虽然写在一个方法，但本质对数据库操作不一样，所以也不算一层）
    //说明两个接口要执行的数据库操作不一致，所以这种写法可以更加简化
  },
  handlePublish: async ({ _id, isPublish, editTime }) => {
    return NewsModel.updateOne(
      { _id: new ObjectId(_id) },
      { isPublish, editTime },
    );
  },
  //{ _id }代表“传递过来的对象的_id属性的值”被解构出来赋值给“新的_id值”
  deleteList: async ({ _id }) => {
    return NewsModel.deleteOne({ _id: new ObjectId(_id) });
  },
  updateList: async (updateData) => {
    return NewsModel.updateOne(
      { _id: new ObjectId(updateData._id) },
      updateData,
    );
  },
};
module.exports = NewsServices;
