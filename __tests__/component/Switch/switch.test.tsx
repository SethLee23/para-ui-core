import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react";
import Switch from "../../../src/Switch";

describe("Switch", () => {
  // render switch
  test("should render switch component", () => {
    const { getByRole } = render(<Switch />);
    expect(getByRole("switch")).toBeInTheDocument();
  });

  // 测试 onChange
  test("should call onChange when clicked", () => {
    const onChange = jest.fn();
    const { getByRole } = render(<Switch onChange={onChange} />);
    fireEvent.click(getByRole("switch"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  // 测试 disabled
  test("should be disabled when disabled prop is true", () => {
    const { getByRole } = render(<Switch disabled />);
    expect(getByRole("switch")).toBeDisabled();
    const onClick = jest.fn();
    fireEvent.click(getByRole("switch"));
    expect(onClick).not.toHaveBeenCalled();
  });

  // 测试loading
  test("should show loading icon when loading", () => {
    const { container } = render(<Switch loading />);
    expect(
      container.querySelector(".component-switch-loading-icon")
    ).toBeInTheDocument();
  });

  // 测试loading的时候，不触发onClick
  test("should not trigger onClick when loading", () => {
    const onClick = jest.fn();
    const { getByRole } = render(<Switch loading onClick={onClick} />);
    fireEvent.click(getByRole("switch"));
    expect(onClick).not.toHaveBeenCalled();
  });

  // 测试label 和 desc
  test("should render label and description", () => {
    const { getByText } = render(
      <Switch label="Test Label" desc="Test Desc" />
    );
    expect(getByText("Test Label")).toBeInTheDocument();
    expect(getByText("Test Desc")).toBeInTheDocument();
  });

  // 测试 labelTooltip
  it("should display labelTooltip", () => {
    const { getByText } = render(
      <Switch labelTooltip={{ title: "show labelTooltip" }} />
    );
    waitFor(
      () => {
        expect(getByText("show labelTooltip")).toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  });

  //测试 descTooltip
  it("should display descTooltip", () => {
    const { getByText } = render(
      <Switch descTooltip={{ title: "show descTooltip" }} />
    );
    waitFor(
      () => {
        expect(getByText("show descTooltip")).toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  });

  // 测试 disabledTitle
  it("should display disabled title when disabled", () => {
    const { getByText } = render(
      <Switch disabled  disabledTooltip={{disabledTitle: '<span>Disabled</span>'}} />
    );
    waitFor(
      () => {
        expect(getByText("Disabled").closest(".rc-tooltip")).toBeVisible();
      },
      { timeout: 1000 }
    );
  });

  // 测试 disabledTooltip
  it("should display tooltip when disabled", async () => {
    const { getByText } = render(
      <Switch disabled disabledTooltip={{ title: "Cannot switch" }} />
    );
    waitFor(
      () => {
        expect(getByText("Cannot switch")).toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  });
});
