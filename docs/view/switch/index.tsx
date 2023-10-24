import React, { FunctionComponent } from "react";
import CodeBox from "../../components/codeBox";
import Switch from "src/Switch";
import APITable from "../../components/apiTable";
import Title from "../../components/title";
import {
  basicSwitch,
  switchWithLoading,
  switchWithHelp,
  disabledTipSwitch,
  descSwitch,
  supSwitch,
  supButtonSwitch,
  descOtherSwitch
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
          components={{Switch}}
          title={"基本"}
          description={"最简单的用法。"}
        >
          <Switch
            label={"标题"}
            labelTooltip={{ tooltip: "帮助提示" }}
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={descSwitch}
          components={{Switch}}
          title={"带描述"}
          description={"带描述的开关。"}
        >
          <Switch
            desc={"描述"}
            required
            descTooltip={{
              tooltip: "帮助提示"
            }}
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={supSwitch}
          components={{Switch}}
          title={"带辅助文案的开关"}
          description={"辅助文案的开关。"}
        >
          <Switch
            supText={"辅助文案"}
            desc={"描述"}
            labelTooltip={{ tooltip: "帮助提示" }}
            onChange={onChange}
          />
        </CodeBox>
      }
            {
        <CodeBox
          code={supButtonSwitch}
          components={{Switch}}
          title={"带辅助文案的开关"}
          description={"辅助文案是跳转的开关。"}
        >
          <Switch
            supText={<a href='www.baidu.com'>点击操作</a>}
            desc={"描述"}
            labelTooltip={{ tooltip: "帮助提示" }}
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={descOtherSwitch}
          components={{Switch}}
          title={"带描述的开关不同位置展示"}
          description={"带描述的开关不同位置展示"}
        >
          <Switch
            desc={"描述"}
            descPlacement={'end'}
            defaultChecked
            onChange={onChange}
          />
        </CodeBox>
      }
      {
        <CodeBox
          code={switchWithLoading}
          components={{Switch}}
          title={"加载中"}
          description={"标识开关操作仍在执行中。"}
        >
          <Switch loadingTitle='正在执行中' loading  defaultChecked />
        </CodeBox>
      }
      <CodeBox
        code={switchWithHelp}
        components={{Switch}}
        title={"帮助提示"}
        description={"带有帮助提示的开关。"}
      >
        {
          <Switch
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
          disabledTooltip={{title:'禁用原因'}}
        />
      </CodeBox>
      <CodeBox
        code={disabledTipSwitch}
        components={{Switch}}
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
