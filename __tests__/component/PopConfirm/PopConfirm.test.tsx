import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import PopConfirm from '../../../src/PopConfirm';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('PopConfirm Component', () => {
  it('基本使用', async () => {
    const onOk = jest.fn();
    const onCancel = jest.fn();
    const onCountdownFinish = jest.fn();
    const { getByTestId, getByText } = render(
      <PopConfirm
        title={'Delete the task'}
        content={'Are you sure to delete this task？'}
        description={'Are you really sure？'}
        type='error'
        overlayClassName='test-popconfirm-overlay'
        okButtonDanger
        countdown
        countdownTime={3}
        okText='okText'
        cancelText='cancelText'
        cancelButtonProps={{ variant: 'text' }}
        onOk={onOk}
        onCancel={onCancel}
        onCountdownFinish={onCountdownFinish}
      >
        <span data-testid='trigger-ele'>删除</span>
      </PopConfirm>
    );
    await act(async () => {
      const triggerEle = getByTestId('trigger-ele');
      fireEvent.click(triggerEle);
      await sleep(300);
      const popconfirm = document.querySelector(`.${$prefixCls}-popconfirm`);
      expect(popconfirm).toBeInTheDocument();
      expect(popconfirm).toHaveClass('test-popconfirm-overlay');
      expect(popconfirm?.querySelector(`.${$prefixCls}-button-contained`)).toBeDisabled();
      await sleep(3000);
      expect(onCountdownFinish).toHaveBeenCalled();

      const okBtn = getByText('okText')?.parentElement;
      expect(okBtn).toBeInTheDocument();
      expect(okBtn).toHaveClass(`${$prefixCls}-button-dangerous`);
      fireEvent.click(okBtn!);
      expect(onOk).toHaveBeenCalled();

      fireEvent.click(triggerEle);
      await sleep(300);
      const cancelBtn = getByText('cancelText')?.parentElement;
      expect(cancelBtn).toBeInTheDocument();
      expect(cancelBtn).toHaveClass(`${$prefixCls}-button-text`);
      fireEvent.click(cancelBtn!);
      expect(onCancel).toHaveBeenCalled();
    });
  });
});
