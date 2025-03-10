import React, { FunctionComponent, useState } from "react";
import CodeBox from "../../components/codeBox";
// import Cascader from 'src/Cascader';
import Cascader from "src/Cascader";
import APITable from "../../components/apiTable";
import Title from "../../components/title";
import {
  basicCascader,
  valueCascader,
  customJoinCascader,
  disabledCascader,
  triggerCascader,
  downChangeCascader,
  childrenCascader,
  titleCascader,
  loadingCascader,
  disableCascader,
} from "./codeString";
import apiData, { apiOptionData } from "./api";
import Alipay from "@para-ui/icons/Alipay";
import LoadingOutlined from "@para-ui/icons/LoadingF";
import "./index.scss";

const addressOptions = [
  {
    label: "福建",
    value: "fj",
    children: [
      {
        label: "福州",
        value: "fuzhou",
        children: [
          {
            label: "马尾",
            value: "mawei",
          },
        ],
      },
      {
        label: "泉州",
        value: "quanzhou",
      },
    ],
  },
  {
    label: "浙江",
    value: "zj",
    children: [
      {
        label: "杭州",
        value: "hangzhou",
        children: [
          {
            label: "余杭",
            value: "yuhang",
          },
        ],
      },
    ],
  },
  {
    label: "北京",
    value: "bj",
    children: [
      {
        label: "朝阳区",
        value: "chaoyang",
      },
      {
        label: "海淀区",
        value: "haidian",
        disabled: true,
      },
    ],
  },
];

const addDisressOptions = [
  {
    label: "福建",
    value: "fj",
    disabled: true,
    disableTitle: "禁用原因提示",
    children: [
      {
        label: "福州",
        value: "fuzhou",
        children: [
          {
            label: "马尾",
            value: "mawei",
          },
        ],
      },
      {
        label: "泉州",
        value: "quanzhou",
      },
    ],
  },
  {
    label: "浙江",
    value: "zj",
    children: [
      {
        label: "杭州",
        value: "hangzhou",
        children: [
          {
            label: "余杭",
            value: "yuhang",
          },
        ],
      },
    ],
  },
  {
    label: "北京",
    value: "bj",
    children: [
      {
        label: "朝阳区",
        value: "chaoyang",
      },
      {
        label: "海淀区",
        value: "haidian",
        disabled: true,
      },
    ],
  },
];

const asnycAddressOptions = [
  {
    label: "福建",
    isLeaf: false,
    value: "fj",
  },
  {
    label: "浙江",
    isLeaf: false,
    value: "zj",
  },
];

const ParaCascader: FunctionComponent = () => {
  const [value, setValue] = useState<(string | number)[]>([]);
  const [downValue, setDownValue] = useState<(string | number)[]>([]);
  const [loading, setLoading] = useState(true);

  const [defaultValue, setDefaultValue] = useState<(string | number)[]>([
    "fj",
    "fuzhou",
    "mawei",
  ]);
  const [options, setOptions] = useState(asnycAddressOptions);
  const loadData = (selectedOptions: string | any[]) => {
    const targetOption = selectedOptions[selectedOptions.length - 1];
    targetOption.loading = true;
    // 动态加载下级数据
    setTimeout(() => {
      targetOption.loading = false;
      targetOption.children = [
        {
          label: `${targetOption.label}动态加载1`,
          value: "dynamic1",
          isLeaf: false,
        },
        {
          label: `${targetOption.label}动态加载2`,
          value: "dynamic2",
        },
      ];
      setOptions([...options]);
    }, 500);
  };

  const onChange = (value: (string | number)[]) => {
    setValue(value);
  };

  const onDownChange = (value: (string | number)[]) => {
    setDownValue(value);
  };

  return (
    <div className={"paraui-cascader-demo"}>
      <Title name={"级联选择器"}>代码演示</Title>
      <CodeBox components={{Cascader,useState,Alipay,LoadingOutlined}} code={basicCascader} title={"基本"} description={"基本。"}>
        <Cascader
          value={value}
          options={addressOptions}
          onChange={onChange}
        ></Cascader>
      </CodeBox>
      <CodeBox components={{Cascader,useState,Alipay,LoadingOutlined}} code={disableCascader} title={"禁用"} description={"禁用某项的级联选择器。"}>
        <Cascader
          value={value}
          options={addressOptions}
          onChange={onChange}
        ></Cascader>
      </CodeBox>
      <CodeBox
        code={valueCascader}
        components={{Cascader,useState,Alipay,LoadingOutlined}}
        title={"带默认值"}
        description={"带默认值。"}
      >
        <Cascader
          options={addressOptions}
          onChange={(val: React.SetStateAction<(string | number)[]>) => {
            setDefaultValue(val);
          }}
          value={defaultValue}
        />
      </CodeBox>
      <CodeBox
        code={titleCascader}
        components={{Cascader,useState,Alipay,LoadingOutlined}}
        title={"带标题的级联选择器"}
        description={
          "带标题的级联选择器，对应的层级标题按照数组顺序会加载到对应层级的菜单里，如果对应层级的菜单没有标题，则传null，例如['省',null,'区']"
        }
      >
        <Cascader  options={addDisressOptions} optionsTitle={["省", "市", "区"]} />
      </CodeBox>

      <CodeBox
        code={disabledCascader}
        components={{Cascader,useState,Alipay,LoadingOutlined}}
        title={"禁用状态"}
        description={"禁用状态的级联选择器"}
      >
        <Cascader disabled disabledTooltip={{title:'禁用原因提示'}} options={addressOptions} />
      </CodeBox>

      <CodeBox
        code={loadingCascader}
        components={{Cascader,useState,Alipay,LoadingOutlined}}
        title={"loading状态"}
        description={"loading状态可由外部控制"}
      >
        <Cascader
          value={value}
          options={addressOptions}
          loading={loading}
          onChange={onChange}
        ></Cascader>
      </CodeBox>

      <CodeBox
        code={triggerCascader}
        components={{Cascader,useState,Alipay,LoadingOutlined}}
        title={"触发选择:hover|click"}
        description={"触发选择:hover|click"}
      >
        <Cascader options={addressOptions} expandTrigger="hover" />
      </CodeBox>

      <CodeBox
        code={downChangeCascader}
        components={{Cascader,useState,Alipay,LoadingOutlined}}
        title={"每次选择触发修改"}
        description={"每次选择的时候触发修改"}
      >
        <Cascader
          options={addressOptions}
          onChange={onDownChange}
          value={downValue}
          changeOnSelect
        />
      </CodeBox>

      <CodeBox
        code={childrenCascader}
        components={{Cascader,useState,Alipay,LoadingOutlined}}
        title={"自定义子节点"}
        description={"自定义子节点"}
      >
        <Cascader options={addressOptions} onChange={onChange} value={value}>
          <div>这是我得自定义节点</div>
        </Cascader>
      </CodeBox>
      <APITable data={apiData} subTitle={"CascaderProps"} />
      <APITable data={apiOptionData} subTitle={"OptionType"} showApi={false} />
    </div>
  );
};

export default ParaCascader;
