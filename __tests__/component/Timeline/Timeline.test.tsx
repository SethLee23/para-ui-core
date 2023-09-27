// status.test.js

import React from "react";
import { render, screen } from "@testing-library/react";
import Timeline from "../../../src/Timeline";
import TimelineItem from "../../../src/Timeline/TimelineItem";
import { $prefixCls,$rcPrefixCls } from "../../../src/GlobalContext/constant";

const prefixCls = `${$prefixCls}-timeline`;

const data = [
  {
    content: "Item 1",
  },
  {
    content: "Item 2",
    disabled: true,
  },
];
describe("Timeline", () => {
  test("renders default timeline", () => {
    render(<Timeline />);
    expect(screen.getByRole("list")).toHaveClass(`${prefixCls}`);
  });

  test("renders pending timeline", () => {
    render(<Timeline pending />);
    expect(screen.getByRole("list")).toHaveClass(
      `${prefixCls}-pending`
    );
  });


  test("renders position reverse", () => {
    render(
      <Timeline reverse>
        <TimelineItem>Item1</TimelineItem>
        <TimelineItem>Item2</TimelineItem>
      </Timeline>
    );
    expect(screen.getByText("Item1")).toBeInTheDocument();
    expect(screen.getByText("Item2")).toBeInTheDocument();
    expect(screen.getByRole("list")).toHaveClass(`${prefixCls}-reverse`);
  });

  test("renders mode timeline", () => {
    const { container: leftTime } = render(<Timeline data={data} mode="left" />);
    const { container: rightTime } = render(<Timeline data={data}  mode="right" />);
    const { container: doubleTime } = render(<Timeline  data={data}  mode="double" />);
    expect(leftTime.querySelector('.component-timeline-item-left')).not.toBeNull();
    expect(rightTime.querySelector('.component-timeline-item-right')).not.toBeNull();
    expect(doubleTime.querySelector('.component-timeline-item-double')).not.toBeNull();
  });

  test("renders data timeline", () => {
    render(<Timeline data={data} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2").parentElement).toHaveClass(`${$rcPrefixCls}-timeline-item-disabled`);
  });
});
