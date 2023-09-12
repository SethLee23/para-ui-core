import React from "react";
import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import Title from "../../../src/Title";

describe("Title", () => {
  it("should render title text", () => {
    const { getByText } = render(<Title title="Hello World" />);
    expect(getByText("Hello World")).toBeInTheDocument();
  });

  it("should render title tooltip", async () => {
    render(<Title title={"Test Title"} titleTooltip={"Tooltip Test"}></Title>);
    const span = screen.getByText("Test Title");
    const tooltipTarget = span.querySelector("span:first-child")!;
    fireEvent.mouseOver(tooltipTarget);
    await waitFor(() => {
      const tooltip = screen.getByText(/Tooltip Test/i);
      expect(tooltip).toBeInTheDocument();
    });
  });

  it("should render sub title", () => {
    const { getByText } = render(<Title title="Title" subTitle="Sub title" />);
    expect(getByText("Sub title")).toBeInTheDocument();
  });

  it("should render link", () => {
    const link = { href: "https://www.example.com", text: "Link" };
    const { getByText } = render(<Title title="Title" link={link} />);
    expect(getByText("Link")).toHaveAttribute("href", link.href);
  });

  it("should render icon", () => {
    const icon = <svg>Icon</svg>;
    const { getByText } = render(<Title title="Title" icon={icon} />);
    expect(getByText("Icon")).toBeInTheDocument();
  });

  it("should render collapse content", async () => {
    const content = <div>Collapsed content</div>;
    const { getByText } = render(
      <Title title="Title" collapseContent={content} />
    );
    setTimeout(() => {
      expect(getByText("Collapsed content")).toBeInTheDocument();
    }, 100);
  });
});
