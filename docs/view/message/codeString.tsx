export const basicMsg = `import { Message } from "@para-ui/core/Message";
import Button from "@para-ui/core/Button";

/**
 * 消息提示
 * @param type 消息类型
 * @param duration 自动关闭的延时，默认5s
 */
const showMsg =
  (type: "success" | "warn" | "error" | "info", duration?: number) => () => {
    Message[type]("这是内容文案", duration);
  };

return (
  <>
    <Button variant={"outlined"} onClick={showMsg("success", 5000)}>
      success
    </Button>
    <Button variant={"outlined"} onClick={showMsg("warn", 3000)}>
      warn
    </Button>
    <Button variant={"outlined"} onClick={showMsg("error")}>
      error
    </Button>
    <Button variant={"outlined"} onClick={showMsg("info")}>
      info
    </Button>
  </>
);
`
export const notAutoClose = `import { Message } from "@para-ui/core/Message";
import Button from "@para-ui/core/Button";

/**
 * 消息提示
 * @param type 消息类型
 * @param duration 小于0时，不自动关闭
 */
const showMsg =
  (type: "success" | "warn" | "error" | "info", duration: number) => () => {
    Message[type]("这是内容文案", duration);
  };

return (
  <>
    <Button variant={"outlined"} onClick={showMsg("success", -1)}>
      success
    </Button>
    <Button variant={"outlined"} onClick={showMsg("warn", -1)}>
      warn
    </Button>
    <Button variant={"outlined"} onClick={showMsg("error", -1)}>
      error
    </Button>
    <Button variant={"outlined"} onClick={showMsg("info", -1)}>
      info
    </Button>
  </>
);
`
export const configMsg = `import { Message } from "@para-ui/core/Message";
import Button from "@para-ui/core/Button";

//消息提示，通过config配置
const showMsgByConfig = (type: "success" | "warn" | "error" | "info") => () => {
  //config更多属性详见api
  Message[type]({
    text: "这是标题",
    desc: "这是内容文案，这是内容文案这是内容文案这是内容文案",
    close: true,
  });
};

return (
  <>
    <Button variant={"outlined"} onClick={showMsgByConfig("success")}>
      success
    </Button>
    <Button variant={"outlined"} onClick={showMsgByConfig("warn")}>
      warn
    </Button>
    <Button variant={"outlined"} onClick={showMsgByConfig("error")}>
      error
    </Button>
    <Button variant={"outlined"} onClick={showMsgByConfig("info")}>
      info
    </Button>
  </>
);
`
export const destroyMsg = `import { Message } from "@para-ui/core/Message";
import Button from "@para-ui/core/Button";

const destroy = () => {
  Message.clear?.();
};

return (
  <>
    <Button variant={"outlined"} onClick={destroy}>
      销毁
    </Button>
  </>
);
`