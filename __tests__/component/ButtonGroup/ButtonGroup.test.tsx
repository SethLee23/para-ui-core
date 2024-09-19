import React, { ReactNode } from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import ButtonGroup from '../../../src/ButtonGroup';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';
import SearchIcon from '@para-ui/icons/Search';
import Off from '@para-ui/icons/Off';
import Delete from '@para-ui/icons/Delete';

const buttonGroupData = [
    { icon: <SearchIcon />, text: '搜索' },
    { icon: <Off />, text: '退出' },
    { icon: <Delete />, text: '删除' }
];

describe('ButtonGroup Component', () => {
    test('props mode', () => {
        const { getByText } = render(<ButtonGroup data={buttonGroupData} mode='text' />);
        expect(getByText('搜索')).toBeInTheDocument();
    });

    test('props className & layout', () => {
        render(<ButtonGroup data={buttonGroupData} layout='vertical' className='button-group-test-layout' />);
        const dom = document.querySelector(`.button-group-test-layout`);
        expect(dom).toBeInTheDocument();
        expect(dom).toHaveClass(`layout-vertical`);
    });

    test('should call onClick callback', () => {
      const onClick = jest.fn();
      render(<ButtonGroup data={buttonGroupData} mode='iconSplit' onClick={onClick} />);
      const dom = document.querySelector(`.${$prefixCls}-button-group button`);
      fireEvent.click(dom!);
      expect(onClick).toHaveBeenCalled();
    });

    test('props showToolTip', async () => {
      const onClick = jest.fn();
      const {getByText} = render(<ButtonGroup data={buttonGroupData} showToolTip={true} />);
      const dom = document.querySelector(`.${$prefixCls}-button-group button`);
      fireEvent.mouseOver(dom!);
      await waitFor(() => {
        const tooltip = getByText('搜索');
        expect(tooltip).toBeInTheDocument();
      });
    });

});
