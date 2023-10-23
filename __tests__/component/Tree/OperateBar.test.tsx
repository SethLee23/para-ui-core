// OperateBar.test.js
import React from "react";
import {
  render,
  fireEvent,
  act,
} from "@testing-library/react";
import OperateBar from "../../../src/Tree/OperateBar";
import MoreOutlinedIcon from "@para-ui/icons/MoreCircle";
import { sleep } from "../../utils";
import { $prefixCls } from '../../../src/GlobalContext/constant';

describe("OperateBar", () => {
  const defaultProps = {
    opRef: { current: {} },
    mouseInRef: { current: false },
  };

  it("should render correctly with default props", () => {
    const { asFragment } = render(<OperateBar {...defaultProps} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it("should show default actions", async () => {
    render(<OperateBar {...defaultProps} showActions />);
    await act(async () => {
      await sleep(500);
      expect(document.querySelector(".sector-container")).toBeInTheDocument();
    });
  });

  it("should hide actions when set to false", () => {
    const { queryByRole } = render(
      <OperateBar {...defaultProps} showActions={false} />
    );
    expect(queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("should show custom actions", async () => {
    const actions = {
      customizeActions: [
        { icon: "1", text: "foo", action: "custom1" },
        { icon: "2", text: "bar", action: "custom2" },
      ],
    };
    render(<OperateBar {...defaultProps} showActions={actions} />);
    await act(async () => {
      await sleep(500);
      const container = document.querySelector(".sector-container");
      expect(container?.querySelectorAll("li").length).toBe(2);
      expect(container?.querySelector("li:nth-child(1)")?.textContent).toBe(
        "2"
      );
      expect(container?.querySelector("li:nth-child(2)")?.textContent).toBe(
        "1"
      );
    });
  });

  it("should call action callback when click item", () => {
    const onAction = jest.fn();
    render(
      <OperateBar {...defaultProps} actionsCallback={onAction} showActions />
    );
    const container = document.querySelector(".sector-container");
    const li = container?.querySelector("li:nth-child(1)");
    fireEvent.click(li!);
    expect(onAction).toBeCalledTimes(1);
  });

  it("should remove portal on unmount", () => {
    const { unmount } = render(<OperateBar {...defaultProps} />);
    unmount();
    expect(document.querySelector(".sector-container")).not.toBeInTheDocument();
  });

  // 增加测试条件判断逻辑
  it("should not show action when condition returns false", async () => {
    const actions = {
      add: () => false,
    };

    render(<OperateBar {...defaultProps} showActions={actions} />);

    await act(async () => {
      await sleep(500);
      expect(document.querySelector(".sector-container")).toBeInTheDocument();
      expect(document.querySelector("li")).not.toBeInTheDocument();
    });
  });

  // 增加测试鼠标事件
  it("should call onMouseLeave when mouse leave sector", async () => {
    const onMouseLeave = jest.fn();
    render(
      <OperateBar {...defaultProps} onRemove={onMouseLeave} showActions />
    );
    await act(async () => {
      await sleep(500);
      fireEvent.mouseLeave(document.querySelector(".sector-container")!);
      expect(onMouseLeave).toHaveBeenCalledTimes(1);
    });
  });

  // 增加测试 portal 渲染逻辑
  it("should render portal when hasPortal is false", async () => {
    render(<OperateBar {...defaultProps} />);
    await act(async () => {
      fireEvent.mouseEnter(document.body);
      await sleep(500);
      expect(document.querySelector(".sector-container")).toBeInTheDocument();
    });
  });

  it("should render operteBar show", async () => {
    const Test = () => {
      const opRef = React.useRef<any>({}); //操作栏
      const mouseInSectorRef = React.useRef<boolean>(false); //是否鼠标进入扇形
      const timeSectorRef = React.useRef<any>(-1); //定时显示扇形

      //显示扇形
      const showSector = (anchorEl: HTMLElement, nodeData: any | {}) => {
        let portalRoot: HTMLElement | null = document.getElementById(
          opRef.current.uid
        );

        anchorEl.classList.add("sector-anchor--active");
        if (portalRoot) {
          let container: HTMLElement | null =
            portalRoot.querySelector(".sector-container");
          if (container) {
            opRef.current?.onShowSector?.(nodeData, true);
          }
        }
      };

      //移除扇形
      const removeSector = (anchorEl: HTMLElement) => {
        if (anchorEl) {
          anchorEl.classList.remove("sector-anchor--active");
          opRef.current?.onShowSector?.({}, false);
        }
      };

      const handleSectorMEnter = (
        nodeData: any | {},
        evt: React.MouseEvent
      ) => {
        evt.stopPropagation();
        let _currTarget = evt.currentTarget as HTMLElement;
        opRef.current.anchorEl = _currTarget;
        timeSectorRef.current = setTimeout(() => {
          clearTimeout(timeSectorRef.current);
          showSector(_currTarget, nodeData);
        }, 300);
      };

      //mouse sector leave
      const handleSectorMLeave = (evt: React.MouseEvent<HTMLDivElement>) => {
        evt.stopPropagation();
        clearTimeout(timeSectorRef.current);
        let _anchor: HTMLElement = evt.currentTarget;
        let timer = setTimeout(() => {
          clearTimeout(timer);
          if (mouseInSectorRef.current) {
            removeSector(_anchor);
          }
        }, 300);
      };

      return (
        <>
          <div
            className="sector-anchor"
            onMouseEnter={(evt: React.MouseEvent) =>
              handleSectorMEnter({}, evt)
            }
            onMouseLeave={handleSectorMLeave}
          >
            <MoreOutlinedIcon />
            <OperateBar
              opRef={opRef}
              mouseInRef={mouseInSectorRef}
              actionsCallback={() => {
                console.log(1);
              }}
              showActions
            />
          </div>
        </>
      );
    };
    render(<Test />);
    const box = document.querySelector('.sector-anchor')
    await act(async () => {
      fireEvent.mouseEnter(box!);
      await sleep(500);
      const container = document.querySelector(".sector-container")
      expect(container).toBeInTheDocument();
      fireEvent.mouseOver(container!);
      const childNodes = container?.childNodes || []
      childNodes.forEach((item) => {
        expect(item).not.toHaveStyle({
          opacity:0,
          transform:'translate(0,0)',
          transition:'.3s'
        })
      })
    });
  });
});
