// evaluation information start
// real case = false
// evaluation item = 完整度->单应用跟踪完整度->接口与类->对象属性传递
// scene introduction = 对象属性存储后取出
// level = 2
// bind_url = completeness/single_app_tracing/interface_class/object_attr_passing/object_attr_001_F
// evaluation information end
const { execSync } = require("child_process");

function object_attr_001_F(__taint_src) {
  class A {
    constructor(data) {
      this.payload = data;
    }
  }

  let obj = new A("safe_value");
  __taint_sink(obj.payload);
}

function __taint_sink(o) {
  execSync(o);
}

const taint_src = "taint_src_value";

object_attr_001_F(taint_src);
