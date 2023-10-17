import ProjectIcon from "@para-ui/icons/Project";
import {
  act,
  fireEvent,
  render,
  screen
} from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import React from "react";
import { $prefixCls } from "../../../src/GlobalContext/constant";
import Tree from "../../../src/Tree";
import TextField from "../../../src/TextField";
import { sleep } from "../../utils";

const prefixCls = `${$prefixCls}-tree`;

const treeData = [
  {
    title: "parent 1",
    key: "0-0",
    children: [
      {
        title: "parent 1-0",
        key: "0-0-0",
        disabled: true,
        children: [
          {
            title: "leaf",
            key: "0-0-0-0",
            disableCheckbox: true,
          },
          {
            title: "leaf",
            key: "0-0-0-1",
          },
        ],
      },
      {
        title: "parent 1-1",
        key: "0-0-1",
        children: [
          {
            title: <span style={{ color: "#3666d6" }}>custom node</span>,
            key: "0-0-1-0",
          },
        ],
      },
    ],
  },
];

describe("Tree", () => {

  test("renders className Tree", () => {
    const { container } = render(<Tree className={'treeClassName'} blockNode treeData={treeData} />);
    expect(container.querySelector('.treeClassName')).not.toBeNull();
    expect(container.querySelector(`.${prefixCls}-block-node`)).not.toBeNull();
  });


  test("renders default Tree", () => {
    const { container } = render(<Tree treeData={treeData} />);
    const tree = container.querySelector(`.${prefixCls}`);
    expect(tree).not.toBeNull();
  });

  test("expands and collapses node on click", () => {
    const { container } = render(<Tree treeData={treeData} />);
    const toggleBtn = container.querySelector(`.${prefixCls}-switcher`);
    expect(toggleBtn).not.toHaveClass(`${prefixCls}-switcher_open`);
    fireEvent.click(toggleBtn!);
    expect(toggleBtn).toHaveClass(`${prefixCls}-switcher_open`);
  });

  // 测试选择框点击
  test("checks node when click on checkbox", () => {
    const { container } = render(<Tree treeData={treeData} checkable />);
    const checkbox = container.querySelector(`.${prefixCls}-checkbox`);
    expect(checkbox).not.toHaveClass(`${prefixCls}-checkbox-checked`);
    fireEvent.click(checkbox!);
    expect(checkbox).toHaveClass(`${prefixCls}-checkbox-checked`);
  });

  test("disabled node renders correctly", () => {
    const treeData = [
      {
        title: "disabled node",
        key: "0-0",
        disabled: true,
      },
    ];
    const { container } = render(<Tree treeData={treeData} />);
    const node = container.querySelector(`.${prefixCls}-treenode-disabled`);
    expect(node).toBeInTheDocument();
  });

  test("renders empty when load data error", async () => {
    const mockLoadData = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          resolve([
            { title: "Node 1", key: "1" },
            { title: "Node 2", key: "2" },
          ]);
        }, 1000);
      });
    };
    // mock 返回错误
    fetchMock.mockReject(new Error("Failed to load"));
    const { findByText } = render(
      <Tree loadData={mockLoadData} notFoundContent={<>没有数据</>} />
    );
    expect(await findByText("没有数据")).toBeInTheDocument();
  });

  test("filter tree nodes by keyword", async () => {
    const Test = () => {
      const treeDataSourceRef = React.useRef(treeData); //避免重复渲染
      const [value, setValue] = React.useState<string>("");
      const [localParam, setLocalParam] = React.useState({
        searchKey: "title",
        searchValue: value,
      });
      const [selectedKeys, setSelectedKeys] = React.useState<React.Key[]>([]);
      const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
        setLocalParam({ searchKey: "title", searchValue: e.target.value });
      };

      return (
        <>
          <TextField value={value} onChange={onChange} placeholder="Search" />
          <Tree
            treeData={treeDataSourceRef.current}
            localFilter={true}
            localParams={localParam}
            selectedKeys={selectedKeys}
            onSelect={(selectedKeys: React.Key[]) => {
              setSelectedKeys(selectedKeys);
            }}
          />
        </>
      );
    };
    const { container } = render(<Test />);
    // 模拟输入
    fireEvent.change(
      container.querySelector(".text-field-content-within-input input")!,
      {
        target: { value: "1" },
      }
    );
    expect(container.querySelector(".empty-image")).toBeNull();
  });

  test("renders showLine Tree", () => {
    const { container } = render(<Tree treeData={treeData} showLine />);
    const line = container.querySelector(`.${prefixCls}-show-line`);
    expect(line).not.toBeNull();
  });

  test("renders checkable Tree", () => {
    const { container } = render(<Tree checkStrictly treeData={treeData} checkable />);
    const box = container.querySelector(`.${prefixCls}-checkbox`);
    expect(box).not.toBeNull();
  });

  test("renders defaultExpandAll Tree", () => {
    const { container } = render(<Tree treeData={treeData} defaultExpandAll />);
    const box = container.querySelector(`.${prefixCls}-switcher_open`);
    expect(box).not.toBeNull();
  });

  test("renders defaultExpandedKeys Tree", () => {
    const { container } = render(
      <Tree treeData={treeData} defaultExpandedKeys={["0-0", "0-0-0"]} />
    );
    const list = container.querySelector(`.${prefixCls}-list-holder-inner`);
    const others = list?.querySelectorAll(`.${prefixCls}-treenode`);
    others?.forEach((li, idx) => {
      if (idx === 0 || idx === 1) {
        expect(li).toHaveClass(`${prefixCls}-treenode-switcher-open`);
      } else {
        expect(li).not.toHaveClass(`${prefixCls}-treenode-switcher-open`);
      }
    });
  });

  test("renders expandedKeys Tree", () => {
    const { container } = render(
      <Tree treeData={treeData} expandedKeys={["0-0", "0-0-0"]} />
    );
    const list = container.querySelector(`.${prefixCls}-list-holder-inner`);
    const others = list?.querySelectorAll(`.${prefixCls}-treenode`);
    others?.forEach((li, idx) => {
      if (idx === 0 || idx === 1) {
        expect(li).toHaveClass(`${prefixCls}-treenode-switcher-open`);
      } else {
        expect(li).not.toHaveClass(`${prefixCls}-treenode-switcher-open`);
      }
    });
  });

  test("renders checkedKeys Tree", () => {
    const { container } = render(
      <Tree
        checkable
        treeData={treeData}
        expandedKeys={["0-0", "0-0-0"]}
        checkedKeys={["0-0"]}
      />
    );
    const list = container.querySelector(`.${prefixCls}-list-holder-inner`);
    expect(list?.firstChild).toHaveClass(
      `${prefixCls}-treenode-checkbox-checked`
    );
  });

  test("renders defaultCheckedKeys Tree", () => {
    const { container } = render(
      <Tree
        checkable
        treeData={treeData}
        expandedKeys={["0-0", "0-0-0"]}
        defaultCheckedKeys={["0-0"]}
      />
    );
    const list = container.querySelector(`.${prefixCls}-list-holder-inner`);
    expect(list?.firstChild).toHaveClass(
      `${prefixCls}-treenode-checkbox-checked`
    );
  });

  test("renders selectable Tree", () => {
    const { container } = render(
      <Tree checkable treeData={treeData} selectable={false} />
    );
    const tree = container.querySelector(`.${prefixCls}-unselectable`);
    expect(tree).not.toBeNull();
  });

  test("renders showIcon Tree", () => {
    const { container } = render(
      <Tree checkable showIcon treeData={treeData} icon={<ProjectIcon />} />
    );
    expect(container.querySelector(`.${prefixCls}-iconEle`)).not.toBeNull();
  });

  test("renders switcherIcon Tree", () => {
    const { container } = render(
      <Tree treeData={treeData} switcherIcon={<ProjectIcon />} />
    );
    const myIcon = container.querySelector(`.${$prefixCls}-icon`);
    expect(myIcon).toHaveAttribute("data-name", "Project");
  });

  test("renders radioable Tree", () => {
    const { container } = render(<Tree treeData={treeData} radioable />);
    const radio = container.querySelector(`.${$prefixCls}-radio`);
    expect(radio).not.toBeNull();
  });

  test("renders showRadio Tree", () => {
    const { container } = render(
      <Tree treeData={treeData} radioable showRadio={false} />
    );
    const radio = container.querySelector(`.${$prefixCls}-radio`);
    expect(radio).toBeNull();
  });

  test("renders notFoundContent Tree", () => {
    render(<Tree treeData={[]} notFoundContent={<>没有数据</>} />);
    expect(screen.queryByText("没有数据")).toBeInTheDocument();
  });

  test("renders onCheck Tree", () => {
    const onCheck = jest.fn();
    const { container } = render(
      <Tree treeData={treeData} checkable onCheck={onCheck} />
    );
    const box = container.querySelector(`.${prefixCls}-checkbox`);
    fireEvent.click(box!);
    expect(onCheck).toHaveBeenCalledTimes(1);
  });

  test("renders onExpand Tree", () => {
    const onExpand = jest.fn();
    const { container } = render(
      <Tree treeData={treeData} onExpand={onExpand} />
    );
    const box = container.querySelector(`.${prefixCls}-switcher`);
    fireEvent.click(box!);
    expect(onExpand).toHaveBeenCalledTimes(1);
  });

  test("renders showActions Tree and actionsCallback", async () => {
    const onActionCallback = jest.fn();
    const { container } = render(
      <Tree
        treeData={treeData}
        actionsCallback={onActionCallback}
        showActions={true}
      />
    );
    const box = container.querySelector(`.${$prefixCls}-tree-title-wrapper`);
    await act(async () => {
      fireEvent.mouseEnter(box!);
      await sleep(300);
      expect(document.querySelector(".sector-anchor")).not.toBeNull();
      const item = document.querySelector(".sector-item");
      fireEvent.click(item!);
      expect(onActionCallback).toHaveBeenCalledTimes(1);
    });

  });

  test("renders radioAble false Tree and icon null", async () => {
    const { container } = render(
      <Tree
        treeData={treeData}
        radioable= {false}
        showIcon
      />
    );
    await act(async () => {
      const icon = container.querySelector(`.${$prefixCls}-tree-switcher`)?.querySelector(`.${$prefixCls}-icon`)
      const dataName = icon?.getAttribute('data-name');
      expect(dataName).toBe('DownTriangleF')
    });
  });

  test("test onFilter",async() => {
    const onFilter = jest.fn((data) => {
      return [];
    });

    const { container } = render(
      <Tree
        treeData={treeData}
        localFilter={true}
        onFilter={onFilter}
        loadedKeys={[]}
      />
    );
    await act(async () => {
      expect(onFilter).toBeCalled()
    });
  })

  test("test loadedKeys",async() => {

    const { container } = render(
      <Tree
        treeData={treeData}
        localFilter={true}
        loadedKeys={['0-0']}
      />
    );
    await act(async () => {
    });
  })
});
