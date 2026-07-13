//抽象出来该函数主要是为了处理带文件的数据，并将其提交给对应
import axios from "axios";

function upload(path, userForm) {
  //由于要传递的数据有文件数据（二进制），所以没办法直接以对象形式传递给后端
  //需要把这个对象变成一个FormData对象
  const params = new FormData();
  //for in会遍历userForm所有属性名，并把属性名给i
  //循环只加非文件字段，因为append方法会将数据转换成字符串
  for (let i in userForm.value) {
    if (i === "file") continue; //跳过 file 字段
    params.append(i, userForm.value[i]);
  }
  if (userForm.value.file) {
    params.append("file", userForm.value.file);
  }
  //axios传递数据时默认传递json字符串，所以需要告诉后端传递的不是json
  return axios.post(path, params, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}
export default upload;
