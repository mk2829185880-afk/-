const jsonwebtoken = require("jsonwebtoken");
//密钥，只有服务器端知道，根据密钥服务器端可以生成和验证token
const secret = "mk大帅哥";
const JWT = {
  //generate方法对jwt生成token的方法（sign）进行了二次封装
  generate(value, expires) {
    //jwt的sign方法生成token，里面需要传进去三个参数
    return jsonwebtoken.sign(value, secret, { expiresIn: expires });
  },
  //verify方法对jwt根据密钥验证token的方法进行了二次封装
  verify(token) {
    try {
      return jsonwebtoken.verify(token, secret);
      //jsonwebtoken.verify(token, secret)如果解码成功，则返回generate方法放进去的value对象
    } catch (e) {
      return false;
    }
  },
};
module.exports = JWT;
