// SplitButton.test.js

import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import SplitButton from '../../../src/Button/SplitButton';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('SplitButton', () => {

  // test('variant props', () => {
  //   // 测试 variant 属性
  //   render(<SplitButton variant="contained" className='button-1'/>);
  //   let button1 = document.getElementsByClassName('button-1')[0].querySelector('button');
  //   expect(button1).toHaveClass(`${$prefixCls}-button-contained`);

  //   render(<SplitButton variant='outlined' className='button-2'/>);
  //   let button2 = document.getElementsByClassName('button-2')[0].querySelector('button');
  //   expect(button2).toHaveClass(`${$prefixCls}-button-outlined`);

  //   render(<SplitButton variant='text' className='button-3'/>);
  //   let button3 = document.getElementsByClassName('button-3')[0].querySelector('button');
  //   expect(button3).toHaveClass(`${$prefixCls}-button-text`);
  // });

  // test('hideStartIcon props', () => {
  //   // 默认应该显示下拉图标
  //   render(<SplitButton className='button-1'/>);
  //   let button1 = document.getElementsByClassName('button-1')[0].querySelector('.button-icon');
  //   expect(button1).toBeInTheDocument();

  //   // 传 true 应该隐藏下拉图标
  //   render(<SplitButton hideStartIcon className='button-2'/>); 
  //   let button2 = document.getElementsByClassName('button-2')[0].querySelector('.button-icon');
  //   expect(button2).not.toBeInTheDocument();
  // });

  // test('disabled props', () => {
  //   render(<SplitButton disabled />);
  //   expect(screen.getByRole('button')).toBeDisabled();
  // });

  // test('buttonProps props', () => {
  //   render(<SplitButton buttonProps={{ 'data-testid': 'custom-button' }} />);
  //   expect(screen.getByTestId('custom-button')).toBeInTheDocument();
  // });

  test('options props', async () => {
    const options = [
      { label: 'Option 1' },
      { label: 'Option 2' }
    ];

    const { debug } = render(<SplitButton options={options} />);

    const button = screen.getByRole('button')

    fireEvent.mouseOver(button);

    await waitFor(async () => {
      expect(screen.getByText(/Option 1/i)).toBeInTheDocument();
      expect(screen.getByText(/Option 2/i)).toBeInTheDocument();
    })
  });

  //   // ...其他属性

  //   test('click callback', () => {
  //     const handleClick = jest.fn();
  //     render(<SplitButton onClick={handleClick} />);

  //     const option = screen.getByText('Option 1');
  //     userEvent.click(option);
  //     expect(handleClick).toHaveBeenCalledWith(expect.objectContaining({
  //       label: 'Option 1' 
  //     }));
  //   });

});