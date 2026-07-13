const UserServices = require("../../services/admin/UserServices");
const JWT = require("../../util/JWT.js");
//把这个函数写成对象的形式，是为了方便管理用户控制器层下面的不同函数
const UserController = {
  login: async (req, res) => {
    const result = await UserServices.login(req.body);
    if (result.length === 0) {
      res.send({ code: "-1", error: "用户名密码不匹配" });
    } else {
      //用户第一次登陆或者用户返回登陆页面重新登陆，都会：
      //生成新的token并返回token
      const token = JWT.generate({ id: result[0]._id }, "1000s");
      res.header("Authorization", token);
      res.send({
        ActionType: "OK",
        UserInfo: {
          userid: result[0]._id,
          username: result[0].username,
          gender: result[0].gender,
          introduction: result[0].introduction,
          avatar: result[0].avatar,
          role: result[0].role,
        },
      });
    }
  },
  upload: async (req, res) => {
    const { username, userid, introduction, gender } = req.body;
    const updateData = {
      userid,
      username,
      introduction,
      gender: Number(gender),
    };
    if (req.file) {
      updateData.avatar = `avataruploads/${req.file.filename}`;
    }
    await UserServices.upload(updateData);
    //这里要注意，从数据库更新后返回一个对象（包含更新了更新了几条数据、是否更新成功等数据），并不返回用户信息
    //可以通过打印来查看：
    //console.log("更新结果:", result1);
    const result = await UserServices.getall({ userid });
    console.log(result);
    if (!result || result.length === 0) {
      res.send({ ActionType: "error", message: "读取用户信息失败" });
    } else {
      res.send({
        ActionType: "OK",
        UserInfo: {
          userid,
          username: result[0].username,
          gender: result[0].gender,
          introduction: result[0].introduction,
          avatar: result[0].avatar,
          role: result[0].role,
        },
      });
    }
  },
  add: async (req, res) => {
    const { username, password, role, introduction, avatar, gender } = req.body;
    const insertData = {
      username,
      password,
      role: Number(role),
      introduction,
      gender: Number(gender),
    };
    if (req.file) {
      insertData.avatar = `avataruploads/${req.file.filename}`;
    }
    await UserServices.add(insertData);
    res.send({ ActionType: "OK" });
  },
  getList: async (req, res) => {
    const result = await UserServices.getList();
    res.send({ ActionType: "OK", data: result });
  },
  delList: async (req, res) => {
    const userid = req.params.id;
    await UserServices.delList(userid);
    res.send({ ActionType: "OK" });
  },
  putList: async (req, res) => {
    const userid = req.params.id;
    const userFrom = req.body;
    await UserServices.putList(userFrom, userid);
    res.send({ ActionType: "OK" });
  },
};

module.exports = UserController;
