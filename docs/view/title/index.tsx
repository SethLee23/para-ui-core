import React, { FunctionComponent } from "react";
import CodeBox from "../../components/codeBox";
import Title from "src/Title";
import APITable from "../../components/apiTable";
import NavTitle from "../../components/title";
import {
  basicUsage,
  titleWithDesc,
  titleWithLink,
  titleIcon,
  titleCollapseContentTip,
} from "./codeString";
import Docker from "@para-ui/icons/Docker";
import apiData from "./api";
import "./index.scss";

//标题
const ParaTitle: FunctionComponent = () => {
  return (
    <div className={"paraui-title-demo"}>
      <NavTitle name={"标题"}>代码演示</NavTitle>
      <CodeBox
        components={{ Docker, Title }}
        code={basicUsage}
        title={"基本用法"}
        description={"基本用法"}
      >
        <Title title={"标题文本"} />
      </CodeBox>
      <CodeBox
        components={{ Docker, Title }}
        code={titleWithDesc}
        title={"带有说明文案和帮助提示"}
        description={"带有描述和帮助提示"}
      >
        <Title
          title={"标题文本"}
          titleTooltip={"提示"}
          subTitle={"简短的说明"}
          link={{
            href: "http://fed.paraview.cn/fed/",
            text: "点击跳转",
          }}
        />
      </CodeBox>
      <CodeBox
        components={{ Docker, Title }}
        code={titleWithLink}
        title={"链接"}
        description={"带有链接"}
      >
        <Title
          title={"标题文本"}
          link={{
            href: "http://fed.paraview.cn/fed/",
            text: "点击跳转",
          }}
        />
      </CodeBox>
      <CodeBox
        components={{ Docker, Title }}
        code={titleIcon}
        title={"图标"}
        description={"自定义图标"}
      >
        <Title title={"标题文本"} icon={<Docker />} size={"large"} />
        <br />
        <Title title={"标题文本"} icon={<Docker />} />
        <br />
        <Title title={"标题文本"} icon={<Docker />} size={"small"} />
      </CodeBox>
      <CodeBox
        components={{ Docker, Title }}
        code={titleCollapseContentTip}
        title={"带折叠内容的标题"}
        description={"带折叠内容的标题"}
      >
        <Title
          title={"标题文本"}
          link={{
            href: "http://fed.paraview.cn/fed/",
            text: "点击跳转",
          }}
          defaultCollapse={true}
        >
          <>这里是折叠内容</>
        </Title>
      </CodeBox>
      <APITable data={apiData} />
    </div>
  );
};

export default ParaTitle;
