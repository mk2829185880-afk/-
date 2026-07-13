const UserModel = require("../../model/UserModel");
const { ObjectId } = require("mongodb");

const UserServices = {
  login: async (data) => {
    const { username, password } = data;
    return UserModel.find({ username, password });
    //该方法会返回一个对象类型数组，每个对象是查询到的不同用户信息
    //对象中的键值对中属性名和对应的值（如变量名）相同时，可以写成下面的写法
    //{ username, password }也是对象写法，相当于{username:username, password:password}
  },
  upload: async ({ avatar, userid, username, introduction, gender }) => {
    const _id = new ObjectId(userid);
    //数据库里面存储的_id是object_id类型，但是从数据库拿出来_id后，经过res.send，它会被封装成字符串类型，
    //所以存在前端的是字符串类型，从前端再拿给后端也是字符串类型，而根据_id去找某条数据并更新的时候需要传递过来的数据类型和数据库类型一样
    const updateFields = { username, introduction, gender };
    if (avatar !== undefined) {
      updateFields.avatar = avatar;
    }
    return UserModel.updateOne({ _id }, updateFields);
  },
  getall: async ({ userid }) => {
    const _id = new ObjectId(userid);
    return UserModel.find({ _id });
  },
  add: async (insertData) => {
    return UserModel.create(insertData);
  },
  getList: async () => {
    return UserModel.find({}, [
      "username",
      "role",
      "avatar",
      "introduction",
      "gender",
      "password",
    ]);
    //传递空对象代表查询全部用户信息，返回的是一个对象类型数组
  },
  delList: async (userid) => {
    const _id = new ObjectId(userid);
    return UserModel.deleteOne({ _id });
  },
  putList: async (updateFields, userid) => {
    const _id = new ObjectId(userid);
    return UserModel.updateOne({ _id }, updateFields);
  },
};
module.exports = UserServices;
