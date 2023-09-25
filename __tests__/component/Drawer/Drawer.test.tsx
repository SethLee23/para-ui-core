import React, { useState } from 'react';
import { render, fireEvent, act, waitFor } from '@testing-library/react';
import Drawer from '../../../src/Drawer';
import Button from '../../../src/Button';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('Drawer Component', () => {
  it('基本使用', async () => {
    const Test = () => {
      const [open, setOpen] = useState(false);

      return (
        <>
          <Button data-testid='trigger-ele' onClick={() => setOpen(true)}>
            Open
          </Button>
          <Drawer
            title='drawer title...'
            open={open}
            size='medium'
            className='drawer-class-test'
            footer={<Button data-testid='footer-btn'>footer btn</Button>}
            okButtonProps={{ className: 'drawer-ok-btn' }}
            cancelButtonProps={{ className: 'drawer-cancel-btn' }}
          >
            <p>drawer contents...</p>
          </Drawer>
        </>
      );
    };
    await act(async () => {
      const { getByTestId, getByText } = render(<Test />);
      const triggerEle = getByTestId('trigger-ele');
      fireEvent.click(triggerEle);
      await sleep(300);
      expect(getByText('drawer title...')).toHaveClass('auto-tips-content');
      expect(getByText('drawer contents...')).toBeInTheDocument();
      const drawerEle = document.querySelector(`.${$prefixCls}-drawer`);
      expect(drawerEle).toHaveClass('drawer-class-test');
      expect(drawerEle?.querySelector(`.${$prefixCls}-drawer-content-wrapper`)).toHaveStyle(
        'width: 630px'
      );
      expect(drawerEle?.querySelector('.drawer-body-footer')).toContainElement(
        getByTestId('footer-btn')
      );
    });
  });

  it('回调方法执行', async () => {
    const onOk = jest.fn();
    const onCancel = jest.fn();
    const onClose = jest.fn();
    const Test = () => {
      const [open, setOpen] = useState(false);

      return (
        <>
          <Button data-testid='trigger-ele' onClick={() => setOpen(true)}>
            Open
          </Button>
          <Drawer
            title='title'
            open={open}
            destroyOnClose
            okButtonProps={{ className: 'drawer-ok-btn' }}
            cancelButtonProps={{ className: 'drawer-cancel-btn' }}
            onOk={onOk}
            onCancel={onCancel}
            onClose={() => {
              setOpen(false);
              onClose();
            }}
          >
            <p>drawer contents...</p>
          </Drawer>
        </>
      );
    };
    await act(async () => {
      const { getByTestId } = render(<Test />);
      const triggerEle = getByTestId('trigger-ele');

      fireEvent.click(triggerEle);
      await sleep(300);
      fireEvent.click(document.querySelector('.drawer-ok-btn')!);
      expect(onOk).toBeCalled();

      fireEvent.click(triggerEle);
      await sleep(300);
      fireEvent.click(document.querySelector('.drawer-cancel-btn')!);
      expect(onCancel).toBeCalled();

      fireEvent.click(triggerEle);
      await sleep(300);
      fireEvent.click(document.querySelector(`.${$prefixCls}-drawer-mask`)!);
      expect(onClose).toBeCalled();
      await waitFor(() => {
        expect(document.querySelector(`.${$prefixCls}-drawer`)).not.toBeInTheDocument();
      });
    });
  });
});
