import React, { FunctionComponent } from "react";
import CodeBox from "../../components/codeBox";
import Switch from "src/Switch";
import APITable from "../../components/apiTable";
import Title from "../../components/title";
import {
  basicSwitch,
  disabledSwitch,
  switchWithLoading,
  switchWithText,
  switchWithHelp,
  disabledTipSwitch,
  descSwitch,
  supSwitch
} from "./codeString";
import apiData from "./api";
import "./index.scss";

//switch
const ParaSwitch: FunctionComponent = () => {
  const onChange = (checked: boolean) => {
    console.log(`switch to ${checked}`);
  };
  return (
    <div className={"paraui-switch-demo"}>
      <Title name={"开关"}>代码演示</Title>
      {
        <CodeBox
          code={basicSwitch}
          title={"基本"}
          description={"最简单的用法。"}
        >
          <Switch
            label={"标题"}
            labelTooltip={{ tooltip: "帮助提示" }}
            defaultChecked
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={descSwitch}
          title={"带描述"}
          description={"带描述的开关。"}
        >
          <Switch
            label={"标题"}
            desc={"描述"}
            labelTooltip={{ tooltip: "帮助提示" }}
            defaultChecked
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={supSwitch}
          title={"带辅助文案的开关"}
          description={"辅助文案的开关。"}
        >
          <Switch
            label={"标题"}
            supText={"辅助文案"}
            labelTooltip={{ tooltip: "帮助提示" }}
            defaultChecked
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={basicSwitch}
          title={"带描述的开关不同位置展示"}
          description={"带描述的开关不同位置展示"}
        >
          <Switch
            label={"标题"}
            labelTooltip={{ tooltip: "帮助提示" }}
            defaultChecked
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={disabledSwitch}
          title={"不可用"}
          description={"Switch 失效状态。"}
        >
          <Switch disabled />
          <br />
          <br />
          <Switch disabled defaultChecked />
        </CodeBox>
      }
      {
        <CodeBox
          code={switchWithLoading}
          title={"加载中"}
          description={"标识开关操作仍在执行中。"}
        >
          <Switch loading />
          <br />
          <br />
          <Switch loading defaultChecked />
        </CodeBox>
      }
      {
        <CodeBox
          code={switchWithText}
          title={"带有文字"}
          description={"带有文字的开关。"}
        >
          <Switch defaultChecked label={"启用"} />
          <br />
          <br />
          <Switch label={"禁用"} />
        </CodeBox>
      }
      <CodeBox
        code={switchWithHelp}
        title={"帮助提示"}
        description={"带有帮助提示的开关。"}
      >
        {
          <Switch
            defaultChecked
            label={"启用"}
            labelTooltip={{ tooltip: "帮助提示" }}
          />
        }
        <br />
        <br />
        <Switch
          label={"禁用"}
          disabled
          labelTooltip={{ tooltip: "帮助提示", tooltipType: "line" }}
        />
      </CodeBox>
      <CodeBox
        code={disabledTipSwitch}
        title={"带禁用tip的开关"}
        description={"带有禁用tip的开关。"}
      >
        <Switch disabled={true} disabledTooltip={{title:'111'}} />
      </CodeBox>
      <APITable data={apiData} />
    </div>
  );
};

export default ParaSwitch;
