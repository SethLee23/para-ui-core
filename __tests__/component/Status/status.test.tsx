// status.test.js

import React from "react";
import { render } from "@testing-library/react";
import Status from "../../../src/Status";
import {$prefixCls} from "../../../src/GlobalContext/constant";

describe("Status", () => {
  it("should render correct status text", () => {
    const { getByText } = render(<Status text="Success" />);
    expect(getByText("Success")).toBeInTheDocument();
  });

  it("should render specific status style", () => {
    const { container } = render(<Status status="error" />);
    expect(container.firstChild).toHaveClass(`${$prefixCls}-status-error`);
  });

  it("should render built-in icon when type passed", () => {
    const { container } = render(<Status icon="success" />);
    const {container:_errContainer} = render(<Status icon="error" />)
    const {container:_nullContainer} = render(<Status icon="text" />)
    const successStatus = container.firstChild as Element;
    const errorStatus = _errContainer.firstChild as Element;
    const nullStatus = _nullContainer.firstChild as Element;
    const statusIcon = nullStatus.querySelector('.status-icon');
    if (successStatus) {
      // 引入状态判断
      expect(successStatus).toBeInTheDocument();
      expect(successStatus.querySelector("svg")).toBeInTheDocument();
      // 后续交互
    } else {
      throw new Error("successStatus element not found"); // 如果为空抛出错误提示
    }
    if(errorStatus){
      expect(errorStatus).toBeInTheDocument();
      expect(errorStatus.querySelector("svg")).toBeInTheDocument();
    } else {
      throw new Error("errorStatus element not found"); // 如果为空抛出错误提示
    }
    if(statusIcon){
      expect(statusIcon.querySelector('svg')).toBeNull(); // svg子元素为空
      expect(statusIcon.children).toHaveLength(0); // 没有子节点
    } else {
      throw new Error("statusIcon element not found"); // 如果为空抛出错误提示
    }

  });

  it("should render custom icon when passed", () => {
    const { container } = render(<Status icon={<i>custom</i>} />);
    expect(container.querySelector("i")).toHaveTextContent("custom");
  });

  it("should merge custom className", () => {
    const { container } = render(<Status className="custom" />);
    expect(container.firstChild).toHaveClass("custom");
  });

  it("should merge custom style", () => {
    const style = { color: "red" };
    const { container } = render(<Status style={style} />);
    expect(container.firstChild).toHaveStyle(style);
  });
});
