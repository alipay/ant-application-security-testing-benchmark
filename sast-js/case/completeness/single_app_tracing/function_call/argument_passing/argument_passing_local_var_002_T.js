// evaluation information start
// real case = true
// evaluation item = 完整度->单应用跟踪完整度->函数和方法调用->参数传递
// scene introduction = 局部变量中转的值传递
// level = 2
// bind_url = completeness/single_app_tracing/function_call/argument_passing/argument_passing_local_var_002_T
// evaluation information end
const { execSync } = require('child_process');

function argument_passing_local_var_002_T(__taint_src) {
  let middle = __taint_src;
  process(middle);

  function process(arg) {
    __taint_sink(arg);
  }
}

function __taint_sink(o) {
  execSync(o);
}

const taint_src = "taint_src_value";

argument_passing_local_var_002_T(taint_src);
