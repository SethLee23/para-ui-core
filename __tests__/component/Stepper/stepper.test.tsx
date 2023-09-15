import React from "react";
import { render } from "@testing-library/react";
import Stepper from "../../../src/Stepper";

describe('Stepper', () => {

  test('renders steps based on steps prop', () => {
    const { container } = render(<Stepper steps={['Step 1','Step 2']}/>);
    expect(container.querySelectorAll('.component-stepper-item')).toHaveLength(2);
  });

  test('highlights current step', () => {
    const { container } = render(<Stepper current={1} steps={['Step 1','Step 2']}/>);
    expect(container.querySelector('.component-stepper-item-process')).toBeInTheDocument();
  });

  test('renders error icon on error step', () => {
    const { container } = render(<Stepper errorStep={1} steps={['Step 1','Step 2']}/>);
    const icon = container.querySelector('svg[data-name="Close"]');
    expect(icon).not.toBeNull();
    expect(icon).toBeInTheDocument();
  });

  const Icon = () => <i className='icon'>Icon</i>;
  test('renders custom icon when provided', () => {
    const { container } = render(<Stepper steps={[{icon: <Icon />}]} />);
    expect(container.querySelector('.icon')).toBeInTheDocument();
  });

  // icon渲染逻辑
  test('renders icon',()=> {
    const { container } = render(<Stepper errorStep={0} steps={[{icon: <Icon />}]} />);
    expect(container.querySelector('svg[data-name="Close"]')).toBeInTheDocument();
    expect(container.querySelector('.icon')).toBeNull();
    expect(container.querySelector('svg[data-name="One"]')).toBeNull();
  })

  test('renders vertical mode when direction vertical',() => {
    const { container } = render(<Stepper direction="vertical" />);
    expect(container.firstChild).toHaveClass('component-stepper-vertical');
  });
});