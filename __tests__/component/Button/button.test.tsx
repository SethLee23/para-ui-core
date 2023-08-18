import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import Button from '../../../src/Button';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('Button Component', () => {

  test('should render button correctly', () => {
    const { getByText } = render(<Button>Test Button</Button>);
    expect(getByText('Test Button')).toBeInTheDocument();
  });

  test('variant props', () => {
    render(<Button variant="contained" data-testid="button-1"/>);
    expect(screen.getByTestId('button-1')).toHaveClass(`${$prefixCls}-button-contained`);

    render(<Button variant="outlined" data-testid="button-2"/>);
    expect(screen.getByTestId('button-2')).toHaveClass(`${$prefixCls}-button-outlined`);
    
    render(<Button variant="text" data-testid="button-3"/>);  
    expect(screen.getByTestId('button-3')).toHaveClass(`${$prefixCls}-button-text`);
  });

  test('size props', () => {
    render(<Button size="small" data-testid="button-1"/>);
    expect(screen.getByTestId('button-1')).toHaveClass(`${$prefixCls}-button-small`);

    render(<Button size="medium" data-testid="button-2"/>);
    expect(screen.getByTestId('button-2')).toHaveClass(`${$prefixCls}-button-medium`);
    
    render(<Button size="large" data-testid="button-3"/>);  
    expect(screen.getByTestId('button-3')).toHaveClass(`${$prefixCls}-button-large`);
  });

  test('should be disabled when disabled is passed', () => {
    const { getByText } = render(<Button disabled>Test Button Disabled</Button>);
    const span = getByText('Test Button Disabled');
    const button = span.parentElement;
    expect(button).toBeDisabled();
  });

  test('loading props', async () => {
    render(<Button loading data-testid="button-1"/>);
    expect(screen.getByTestId('button-1')).toHaveClass(`${$prefixCls}-button-loading`);
    render(<Button loading={{delay: 100}} data-testid="button-2"/>);
    await act(async () => {
      expect(screen.getByTestId('button-2')).toHaveClass(`${$prefixCls}-button-loading`);
      await sleep(100)
      expect(screen.getByTestId('button-2')).not.toHaveClass(`${$prefixCls}-button-loading`);
  })

  });

  test('should call onClick callback', () => {
    const onClick = jest.fn();
    const { getByText } = render(<Button onClick={onClick}>Test Button</Button>);
    fireEvent.click(getByText('Test Button'));
    expect(onClick).toHaveBeenCalled();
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




  // test('danger props', () => {
  //   render(<Button danger />);
  //   expect(screen.getByRole('button')).toHaveClass('dangerous');  
  // });
  
  // test('href props', () => {
  //   render(<Button href="/path" />);
  //   expect(screen.getByRole('link')).toHaveAttribute('href', '/path');
  // });

  // test('target props', () => {
  //   render(<Button target="_blank" />);
  //   expect(screen.getByRole('link')).toHaveAttribute('target', '_blank');
  // });


});
