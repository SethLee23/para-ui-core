import React, { useState } from "react";
import { render, fireEvent } from "@testing-library/react";
import Cascader from "../../../src/Cascader";
import { $prefixCls } from "../../../src/GlobalContext/constant";
import { act } from "react-dom/test-utils";
import { sleep } from "../../utils";
import { Alipay } from "@para-ui/icons";
import LoadingOutlined from "@para-ui/icons/LoadingF";

const addressOptions = [
  {
    label: "福建",
    value: "fj",
    disabled: true,
    disableTitle: "就是想禁用你",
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


const preCls = `${$prefixCls}-cascader`;

describe("Cascader Component", () => {
  it("Cascader Default", async () => {
    const Test = () => {
      return <Cascader options={addressOptions}></Cascader>;
    };
    const { container } = render(<Test />);

    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      fireEvent.click(input!);
      await sleep(300);
      const menu = document.querySelector(`.${preCls}-menus`);
      expect(input).toBeInTheDocument();
      expect(menu).toBeInTheDocument();
    });
  });

  it("Cascader Value Default", async () => {
    const Test = () => {
      const [defaultValue] = useState<(string | number)[]>([
        "fj",
        "fuzhou",
        "mawei",
      ]);
      return (
        <Cascader options={addressOptions} value={defaultValue}></Cascader>
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      expect(input).toHaveTextContent("福建/福州/马尾");
      fireEvent.click(input!);
      await sleep(300);
      const menu = document.querySelector(`.${preCls}-menus`);
      const secondElement = menu?.children[1].firstElementChild;
      expect(secondElement).toHaveClass(`${preCls}-menu-item-active`);
    });
  });

  it("Cascader titleCascader Default", async () => {
    const Test = () => {
      return (
        <Cascader
          options={addressOptions}
          optionsTitle={["省", "市", "区"]}
        ></Cascader>
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      fireEvent.click(input!);
      await sleep(300);
      const title = document.querySelector(`.menu-title`);
      expect(title).toBeInTheDocument();
    });
  });

  it("Cascader customIcon And customJoin Default", async () => {
    const Test = () => {
      const [value, setValue] = useState<(string | number)[]>([]);
      const onChange = (value: (string | number)[]) => {
        setValue(value);
      };
      return (
        <Cascader
          options={addressOptions}
          expandJoin=","
          value={value}
          onChange={onChange}
          expandIcon={<Alipay />}
        />
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      fireEvent.click(input!);
      await sleep(300);
      const alipay = document.querySelector('[data-name="Alipay"]');
      expect(alipay).toBeInTheDocument();
      const menu = document.querySelector(`.${preCls}-menus`);
      fireEvent.click(menu?.firstElementChild?.children[2]!);
      await sleep(300);
      fireEvent.click(menu?.children[1]?.children[0]!);
      expect(input).toHaveTextContent("北京,朝阳区");
    });
  });

  it("Cascader diabled", () => {
    const Test = () => {
      return <Cascader disabled options={addressOptions} />;
    };
    const { container } = render(<Test />);
    const input = container.querySelector(`.${preCls}-select-content`);
    expect(input).toHaveClass(`${preCls}-select-disabled`);
  });

  it("Cascader loading", async () => {
    const Test = () => {
      const [loading, setLoading] = useState(true);
      return <Cascader loading={loading} options={addressOptions} />;
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      fireEvent.click(input!);
      await sleep(300);
      const loading = document.querySelector(`.${preCls}-loading`);
      expect(loading).toBeInTheDocument();
    });
  });

  it("Cascader trigger mode", async () => {
    const Test = () => {
      return <Cascader options={addressOptions} expandTrigger="hover" />;
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      fireEvent.click(input!);
      await sleep(300);
      const menu = document.querySelector(`.${preCls}-menus`);
      fireEvent.mouseOver(menu?.firstElementChild?.children[2]!);
      await sleep(300);
      expect(menu?.children[1]?.children[0]).toHaveTextContent("朝阳区");
    });
  });

  it("Cascader changeOnSelect mode", async () => {
    const Test = () => {
      const [downValue, setDownValue] = useState<(string | number)[]>([]);
      const onDownChange = (value: (string | number)[]) => {
        setDownValue(value);
      };
      return (
        <Cascader
          options={addressOptions}
          onChange={onDownChange}
          value={downValue}
          changeOnSelect
        />
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      fireEvent.click(input!);
      await sleep(300);
      const menu = document.querySelector(`.${preCls}-menus`);
      fireEvent.click(menu?.firstElementChild?.children[2]!);
      await sleep(300);
      expect(input).toHaveTextContent("北京");
    });
  });

  it("Cascader changeOnSelect mode", async () => {
    const Test = () => {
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
      return (
        <Cascader
          options={options}
          loadingIcon={<LoadingOutlined className={`loading-icon`} />}
          loadData={loadData}
        />
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = container.querySelector(`.${preCls}-select-content`);
      fireEvent.click(input!);
      await sleep(300);
      const menu = document.querySelector(`.${preCls}-menus`);
      fireEvent.click(menu?.firstElementChild?.children[1]!);
      await sleep(600);
      expect(menu?.children[1]?.children[0]).toHaveTextContent("浙江动态加载1");
    });
  });
});
