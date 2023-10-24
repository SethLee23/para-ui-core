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
  TimeLineCollapse,
  customTimeLine,
} from "./codeString";
import apiData, { dataItemApi } from "./api";
import LoadingOutlined from "@para-ui/icons/LoadingF";
import Collapse from "src/Collapse";
import CheckCircleF from "@para-ui/icons/CheckCircleF";
import CloseCircleF from "@para-ui/icons/CloseCircleF";
import Complete from '@para-ui/icons/CheckCircleF';
import "./index.scss";

const { Panel } = Collapse;

//timeLine
const ParaTimeLine: FunctionComponent = () => {
  const iconData = [
    {
      dotIcon: <Complete/>,
      content: Date(),
    },
    {
      dotIcon: <Complete/>,
      content: Date(),
    },
    {
      dotIcon: <Complete/>,
      content: Date(),
    },
  ];
  const data = [
    {
      content: Date(),
    },
    {
      content: Date(),
    },
    {
      content: Date(),
    },
  ];

  const collapseData = [
    {
      label: Date(),
      content: (
        <Collapse className={`time-collapse`}>
          <Panel header={<span style={{ zIndex: "1" }}>这是标题</span>} key="1">
            {
              "这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容"
            }
          </Panel>
        </Collapse>
      ),
    },
    {
      label: Date(),
      content: (
        <Collapse className={`time-collapse`}>
          <Panel header={<span style={{ zIndex: "1" }}>这是标题</span>} key="1">
            {
              "这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容"
            }
          </Panel>
        </Collapse>
      ),
    },
    {
      label: Date(),
      content: (
        <Collapse className={`time-collapse`}>
          <Panel header={<span style={{ zIndex: "1" }}>这是标题</span>} key="1">
            {
              "这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容"
            }
          </Panel>
        </Collapse>
      ),
    },
  ];

  const customData = [
    {
      dotIcon: <CheckCircleF />,
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      dotIcon: <CheckCircleF />,
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      dotIcon: <CheckCircleF />,
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
  ];

  const dableData = [
    {
      label: Date(),
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      label: Date(),
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      label: Date(),
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
  ];

  return (
    <div className={"paraui-timeLine-demo"}>
      <Title name={"时间轴"}>代码演示</Title>
      <CodeBox
        components={{Timeline,LoadingOutlined,Collapse,CheckCircleF,CloseCircleF,Panel}}
        code={numTimeLine}
        title={"基本用法"}
        description={"最基本的用法"}
      >
        <Timeline reverse data={data} pendingDot={<>33333</>} />
      </CodeBox>
      <CodeBox
        code={TimeLineCollapse}
        components={{Timeline,LoadingOutlined,Collapse,CheckCircleF,CloseCircleF,Panel}}
        title={"折叠的时间轴"}
        description={"组件库提供代码模板，需产线自行书写"}
      >
        <Timeline reverse data={collapseData} pendingDot={<>33333</>} />
      </CodeBox>
      <CodeBox
        code={customTimeLine}
        components={{Timeline,LoadingOutlined,Collapse,CheckCircleF,CloseCircleF,Panel}}
        title={"其他形式的时间轴"}
        description={"时间轴内容自定义，产线自行书写"}
      >
        <Timeline reverse data={customData} pendingDot={<>33333</>} />
      </CodeBox>
      <CodeBox
        code={iconTimeLine}
        components={{Timeline,LoadingOutlined,Collapse,CheckCircleF,CloseCircleF,Panel,Complete}}
        title={"图标用法"}
        description={"带有图标的时间轴"}
      >
        <Timeline data={iconData} />
      </CodeBox>
      <CodeBox
        code={alignTimeline}
        title={"内容排列方向"}
        components={{Timeline,LoadingOutlined,Collapse,CheckCircleF,CloseCircleF,Panel}}
        description={"align 可以设置内容位于时间轴的位置"}
      >
        <Timeline data={data} align={"right"} />
      </CodeBox>
      <CodeBox
        code={alternateTimeline}
        components={{Timeline,LoadingOutlined,Collapse,CheckCircleF,CloseCircleF,Panel}}
        title={"交替展现"}
        description={"内容在时间轴两侧轮流出现。"}
      >
        <Timeline data={data} align={"alternate"} />
      </CodeBox>
      <CodeBox
        code={doubleTimeline}
        components={{Timeline,LoadingOutlined,Collapse,CheckCircleF,CloseCircleF,Panel}}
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
