import React, {ReactNode} from 'react';
import {render, fireEvent, act} from '@testing-library/react';
import OperateBtn, {OperateBtnListProps} from '../../../src/OperateBtn';
import EditOutline from "@para-ui/icons/EditOutline";
import BlacklistAudit from "@para-ui/icons/BlacklistAudit";
import Delete from "@para-ui/icons/Delete";
import Accelerate from "@para-ui/icons/Accelerate";
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('OperateBtn Component', () => {
    it('OperateBtn correctly', async () => {
        let label: ReactNode = '';
        const list: OperateBtnListProps[] = [
            {
                label: '编辑',
                icon: <EditOutline />,
                onClick: (item: OperateBtnListProps) => {
                    label = '编辑'
                }
            },
            {
                label: '查看',
                disabled: true,
                icon: <BlacklistAudit />
            },
            {
                label: '删除',
                icon: <Delete />,
                danger: true
            },
            {
                label: '清理',
                icon: <Accelerate />
            },
            {
                label: '清理清理清理清理清理',
                icon: <Accelerate />
            },
            {
                label: '清理禁用',
                disabled: true,
                icon: <Accelerate />
            },
            {
                label: '清理',
                danger: true,
                icon: <Accelerate />
            }
        ]
        const Test = () => {
            const clickBtn = (item: OperateBtnListProps) => {
                label = item.label;
            }

            return (
                <OperateBtn list={list} onClick={clickBtn} />
            )
        }
        await act(async () => {
            const {container} = render(<Test />);
            const button = container.querySelector(`.${$prefixCls}-operate-btn > button`)!;
            fireEvent.click(button);
            expect(label).toBe('编辑');
            const disabledButton = container.querySelector(`.${$prefixCls}-button--disabled`)!;
            fireEvent.click(disabledButton);
            const button1 = container.querySelector(`.${$prefixCls}-operate-btn > button:nth-of-type(2)`)!;
            fireEvent.click(button1);
            const buttonMore = container.querySelector(`.${$prefixCls}-operate-btn > button:last-child`)!;
            fireEvent.click(buttonMore);
        })
    });
});
