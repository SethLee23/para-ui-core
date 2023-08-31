import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import Tooltip from '../../../src/Tooltip';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('Tooltip Component', () => {
  it('基本使用', async () => {
    const onVisibleChange = jest.fn();
    const { getByTestId } = render(
      <Tooltip
        title='title'
        followCursor
        maxWidth={200}
        overlayClassName='test-tooltip-overlay'
        overlayStyle={{ color: 'red' }}
        overlayInnerStyle={{ color: 'green' }}
        onVisibleChange={onVisibleChange}
      >
        <span data-testid='trigger-ele'>鼠标移入显示</span>
      </Tooltip>
    );
    await act(async () => {
      fireEvent.mouseOver(getByTestId('trigger-ele'));
      await sleep(300);
      const tooltip = document.querySelector(`.${$prefixCls}-tooltip`);
      expect(tooltip).toBeInTheDocument();
      expect(tooltip).toHaveClass('test-tooltip-overlay');
      expect(tooltip).toHaveStyle('color: red; max-width: 200px;');
      expect(document.querySelector('.component-tooltip-inner')).toHaveStyle('color: green');
      expect(onVisibleChange).toHaveBeenCalledWith(true);

      fireEvent.mouseLeave(getByTestId('trigger-ele'));
      await sleep(300);
      expect(
        document.querySelector(`.${$prefixCls}-tooltip.component-tooltip-hidden`)
      ).toBeInTheDocument();
      expect(onVisibleChange).toHaveBeenCalledWith(false);
    });
  });

  it('控制浮层显示', () => {
    render(
      <Tooltip open title='title'>
        <span>文字</span>
      </Tooltip>
    );
    expect(document.querySelector(`.${$prefixCls}-tooltip`)).toBeInTheDocument();
  });

  it('无title不展示', async () => {
    const { getByTestId } = render(
      <Tooltip>
        <span data-testid='trigger-ele'>鼠标移入显示</span>
      </Tooltip>
    );
    await act(async () => {
      fireEvent.mouseOver(getByTestId('trigger-ele'));
      await sleep(300);
      expect(document.querySelector(`.${$prefixCls}-tooltip`)).not.toBeInTheDocument();
    });
  });

  it('关闭后销毁Tooltip', async () => {
    const { getByTestId } = render(
      <Tooltip title='title' trigger='click' destroyTooltipOnHide>
        <span data-testid='trigger-ele'>鼠标点击显示</span>
      </Tooltip>
    );
    await act(async () => {
      fireEvent.click(getByTestId('trigger-ele'));
      await sleep(500);
      fireEvent.click(getByTestId('trigger-ele'));
      await sleep(300);
      expect(document.querySelector(`.${$prefixCls}-tooltip`)).not.toBeInTheDocument();
    });
  });
});
