import React, { FunctionComponent } from "react";
import CodeBox from "../../components/codeBox";
import Timeline from "src/Timeline";
import APITable from "../../components/apiTable";
import Title from "../../components/title";
import {
  iconTimeLine,
  numTimeLine,
  alternateTimeline,
  alignTimeline,
  doubleTimeline,
} from "./codeString";
import apiData, { dataItemApi } from "./api";
import Complete from "@para-ui/icons/CheckCircleF";
import "./index.scss";

//timeLine
const ParaTimeLine: FunctionComponent = () => {
  const iconData = [
    {
      dotIcon: <Complete />,
      content: Date(),
    },
    {
      dotIcon: <Complete />,
      content: Date(),
    },
    {
      dotIcon: <Complete />,
      content: Date(),
    },
  ];
  const data = [
    {
      content: Date(),
      disabled: true,
    },
    {
      content: Date(),
    },
    {
      content: Date(),
    },
  ];

  const dableData = [
    {
      label: Date(),
      content: Date(),
    },
    {
      label: Date(),
      content: Date(),
    },
    {
      label: Date(),
      content: Date(),
    },
  ];

  return (
    <div className={"paraui-timeLine-demo"}>
      <Title name={"时间轴"}>代码演示</Title>
      <CodeBox
        code={numTimeLine}
        title={"基本用法"}
        description={"最基本的用法"}
      >
        <Timeline reverse data={data} pendingDot={<>33333</>}  />
      </CodeBox>
      <CodeBox
        code={iconTimeLine}
        title={"图标用法"}
        description={"带有图标的时间轴"}
      >
        <Timeline data={iconData} />
      </CodeBox>
      <CodeBox
        code={alignTimeline}
        title={"内容排列方向"}
        description={"align 可以设置内容位于时间轴的位置"}
      >
        <Timeline data={data} align={"right"} />
      </CodeBox>
      <CodeBox
        code={alternateTimeline}
        title={"交替展现"}
        description={"内容在时间轴两侧轮流出现。"}
      >
        <Timeline data={data} align={"alternate"} />
      </CodeBox>
      <CodeBox
        code={doubleTimeline}
        title={"双列展现"}
        description={"内容在时间轴两侧出现。"}
      >
        <Timeline data={dableData} align={"double"} />
      </CodeBox>
      <APITable data={apiData} />
      <APITable data={dataItemApi} showApi={false} subTitle={"DataItem"} />
    </div>
  );
};

export default ParaTimeLine;
