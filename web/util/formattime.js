import dayjs from "dayjs";
import utc from "dayjs/plugin/utc"; //utc时间处理插件
import timezone from "dayjs/plugin/timezone"; //时区转换插件
dayjs.extend(utc);
dayjs.extend(timezone);
//第一个参数是要处理的字符串，第二个参数是想要生成的格式（可以自己传参的时候指定）
export const formatTime = (dateStr, format = "YYYY-MM-DD HH:mm:ss") => {
  if (!dateStr) return "";
  //这行的意思大概就是处理utc字符串、转换时区、按照第二个参数的样式指定输出
  return dayjs.utc(dateStr).tz("Asia/Shanghai").format(format);
};
