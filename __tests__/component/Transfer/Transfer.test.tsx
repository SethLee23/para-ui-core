import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Transfer, { IItemDataProps } from "../../../src/Transfer";
import { act } from "react-dom/test-utils";
import { sleep } from "../../utils";
import { $prefixCls } from "../../../src/GlobalContext/constant";

const mockData: IItemDataProps[] = [];
const mockData2: IItemDataProps[] = [];
const mockData3: IItemDataProps[] = [];
const data: IItemDataProps[] = [
  { key: "1", name: "Item 1" },
  { key: "2", name: "Item 2" },
];
for (let i = 0; i < 4; i++) {
  mockData.push({
    key: i.toString(),
    name: `content${i + 1}`,
    disabled: i === 1,
  });
}
for (let i = 0; i < 5; i++) {
  mockData2.push({
    key: i.toString(),
    name: `content${i + 1}`,
    tagColor: `rgb(${Math.floor(Math.random() * 256)},${Math.floor(
      Math.random() * 256
    )},${Math.floor(Math.random() * 256)})`,
  });
}

for (let i = 0; i < 5; i++) {
  mockData3.push({
    key: i.toString(),
    name: `content${i + 1}`,
    tagColor: `rgb(${Math.floor(Math.random() * 256)},${Math.floor(
      Math.random() * 256
    )},${Math.floor(Math.random() * 256)})`,
  });
}

const defaultValue = ["1"];

const preCls = `${$prefixCls}-transfer`;

describe("Transfer", () => {
  it("should allCheck item and up down item", async () => {
    const Test = () => {
      return (
        <>
          <Transfer data={mockData} />
        </>
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const allCheckBtn =
        container.querySelector(".footer")?.firstElementChild?.children[0];
      const reverseCheckBtn =
        container.querySelector(".footer")?.firstElementChild?.children[1];
      fireEvent.click(allCheckBtn!);
      await sleep(100);
      const itemArr = container.querySelectorAll(".item");
      itemArr.forEach((item, index) => {
        if (index === 1) {
          expect(item).toHaveClass("item-disabled");
        } else {
          expect(item).toHaveClass("item-checked");
        }
      });
      fireEvent.click(allCheckBtn!);
      await sleep(300);
      fireEvent.click(itemArr[0]!);
      await sleep(300);
      fireEvent.click(reverseCheckBtn!);
      await sleep(300);
      itemArr.forEach((item, index) => {
        if (index === 2 || index === 3) {
          expect(item).toHaveClass("item-checked");
        }
      });
      const rtnBtn = container.querySelector(".btn-right");
      fireEvent.click(rtnBtn!);
      await sleep(300);
      const rightContent = container
        .querySelectorAll(".box")[1]
        .querySelector(".context");
      fireEvent.click(rightContent?.firstElementChild!);
      await sleep(300);
      const downBtn = container.querySelector(".moveBtn")?.children[2];
      fireEvent.click(downBtn!);
      const targetLabel =
        rightContent?.children[1].querySelector(".auto-tips-content");
      expect(targetLabel).toHaveTextContent("content3");
      await sleep(300);
      const upBtn = container.querySelector(".moveBtn")?.children[1];
      fireEvent.click(upBtn!);
      const targetLabel2 =
        rightContent?.children[1].querySelector(".auto-tips-content");
      expect(targetLabel2).toHaveTextContent("content4");
    });
  });
  it("should render left and right box", () => {
    render(
      <Transfer
        data={mockData2}
        onChange={(val) => {
          console.log(val);
        }}
      />
    );
    expect(screen.getByText("Left")).toBeInTheDocument();
    expect(screen.getByText("Right")).toBeInTheDocument();
  });

  it("should render data in left box", () => {
    render(<Transfer data={mockData} />);

    expect(screen.getByText("content1")).toBeInTheDocument();
    expect(screen.getByText("content2")).toBeInTheDocument();
    expect(screen.getByText("content3")).toBeInTheDocument();
    expect(screen.getByText("content4")).toBeInTheDocument();
  });

  it("should render selected value in right box", () => {
    render(<Transfer data={data} value={defaultValue} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("should call items check", async () => {
    const onChange = jest.fn();
    const { container, getByText } = render(
      <Transfer data={mockData} onChange={onChange} />
    );
    await act(async () => {
      const item1 = container.querySelector(".item");
      fireEvent.click(item1!);
      await sleep(300);
      expect(item1).toHaveClass("item-checked");
    });
  });

  it("should search item", async () => {
    const onChange = jest.fn();
    const Test = () => {
      const [val, setVal] = React.useState<any>([]);
      return (
        <>
          <Transfer value={val} data={mockData} onChange={onChange} />
        </>
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const input = document
        .querySelector(`.${$prefixCls}-text-field`)
        ?.querySelector("input");
      const context = container
        .querySelector(".box")
        ?.querySelector(".context");
      fireEvent.change(input!, {
        target: { value: "3" },
      });
      await sleep(500);
      context?.childNodes.forEach((item, index) => {
        if(index === 2){
          expect(item).toBeInTheDocument()
        } else {
          expect(item).toHaveStyle('display: none')
        }
      });
    });
  });

  it("should tagColor item", async () => {
    const onChange = jest.fn();
    const Test = () => {
      const [val, setVal] = React.useState<any>([]);
      return (
        <>
          <Transfer value={val} data={mockData2} onChange={onChange} />
        </>
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      await sleep(300);
      const item = container.querySelector(".item");
      expect(item).toHaveClass("item-border");
    });
  });

  it("should righticon content", async () => {
    const Test = () => {
      const [val, setVal] = React.useState<any>([]);
      return (
        <>
          <Transfer value={val} data={mockData} rightIcon={() => <>1111</>} />
        </>
      );
    };
    render(<Test />);
    await act(async () => {
      await sleep(300);
      const item = document.querySelector(".item");
      expect(item?.children[1]?.textContent).toBe("1111");
    });
  });

  it("should call onChange when move items", async () => {
    const onChange = jest.fn();
    const Test = () => {
      const [val, setVal] = React.useState<any>([]);
      return (
        <>
          <Transfer value={val} data={mockData} onChange={onChange} />
        </>
      );
    };
    const { container } = render(<Test />);
    await act(async () => {
      const rightContent = container.querySelectorAll(".box")[1];
      await sleep(300);
      const rightBtn = container.querySelector(".btn-right");
      expect(rightBtn).toBeInTheDocument();
      fireEvent.click(rightBtn!);
      await sleep(100);
      expect(onChange).toHaveBeenCalledTimes(1);
      const rightContext = rightContent.querySelector(".context");
      expect(rightContext?.children.length).toBe(1);
    });
  });
});
