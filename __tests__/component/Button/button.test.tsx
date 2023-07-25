import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Button from '../../../src/Button';

describe('Button Component', () => {
  test('should render button correctly', () => {
    const { getByText } = render(<Button>Test Button</Button>);
    expect(getByText('Test Button')).toBeInTheDocument();
  });

  test('should call onClick callback', () => {
    const onClick = jest.fn();
    const { getByText } = render(<Button onClick={onClick}>Test Button</Button>);
    fireEvent.click(getByText('Test Button'));
    expect(onClick).toHaveBeenCalled();
  });

  test('should be disabled when disabled is passed', () => {
    const { getByText } = render(<Button disabled>Test Button</Button>);
    const span = getByText('Test Button');
    const button = span.parentElement;
    expect(button).toBeDisabled();
  });

  test('renders disabled button with tooltip', async () => {
    render(<Button disabled toolTipTitle={'Button is disabled'}>Test Button</Button>);
    const span = screen.getByText('Test Button');
    const button = span.parentElement!;
    expect(button).toBeDisabled();
    const tooltipTarget = button.parentElement!;
    fireEvent.mouseOver(tooltipTarget);
    await waitFor(() => {
      const tooltip = screen.getByText(/Button is disabled/i);
      expect(tooltip).toBeInTheDocument();
    });
  });

  test('should render icon button correctly with tooltip', async () => {
    const { getByText } = render(
      <Button.IconButton toolTipTitle={'IconButton toolTip'}>
        <i className="fa fa-cog" />
      </Button.IconButton>
    );
    const button = screen.getByRole('button')
    const iconElement = button.querySelector('i.fa.fa-cog')!;
    expect(iconElement).toBeInTheDocument();
    fireEvent.mouseOver(button);
    await waitFor(() => {
      const tooltip = getByText('IconButton toolTip');
      expect(tooltip).toBeInTheDocument();
    });
  });
});
