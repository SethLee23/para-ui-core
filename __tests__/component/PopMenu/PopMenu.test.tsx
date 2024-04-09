/*
 * @Author: ygj
 * @Date: 2024-04-09 16:11:21
 * @LastEditTime: 2024-04-09 16:37:56
 * @LastEditors: ygj
 * @Description:
 * @FilePath: /para-ui-core/__tests__/component/PopMenu/PopMenu.test.tsx
 */
import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import PopMenu from '../../../src/PopMenu';
import Button from '../../../src/Button';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('PopMenu Component', () => {
    it('基本使用', async () => {
        const { getByText } = render(
            <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={[
                    {
                        name: 'op1',
                        title: '操作1',
                        help: '帮助提示',
                        children: [
                            {
                                name: 'op1-1',
                                title: '操作1-1'
                            }
                        ]
                    },
                    {
                        name: 'op2',
                        title: '操作2'
                    },
                    {
                        name: 'op3',
                        disabled: true,
                        disabledTip: '禁用',
                        title: '操作3'
                    }
                ]}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Hover</Button>
            </PopMenu>
        );
        await act(async () => {
            fireEvent.mouseOver(getByText('Hover'));
            await sleep(500); // 模拟 hover 延时
            expect(document.querySelector(`.${$prefixCls}-pop-menu`)).toBeInTheDocument();
        });
    });

    it('自定义样式', async () => {
        const { getByText } = render(
            <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={[
                    {
                        name: 'op1',
                        title: '操作1',
                        help: '帮助提示',
                        children: [
                            {
                                name: 'op1-1',
                                title: '操作1-1'
                            }
                        ]
                    }
                ]}
                contentClassName="button"
                menuStyle={{ minWidth: '300px' }}
                menuClassName="pop-menu-custom"
            >
                <Button variant={'outlined'}>Custom Style</Button>
            </PopMenu>
        );
        await act(async () => {
            fireEvent.mouseOver(getByText('Custom Style'));
            await sleep(500); // 模拟 hover 延时
            expect(document.querySelector('.pop-menu-custom')).toHaveStyle('minWidth: 300px');
        });
    });

    it('自定义渲染', async () => {
        const { getByText } = render(
            <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={[
                    {
                        name: 'op1',
                        help: '帮助提示',
                        render: handle => {
                            return (
                                <div style={{ padding: 10 }}>
                                    <Button
                                        variant="text"
                                        style={{ padding: 0 }}
                                        onClick={() => handle.closeMenu()}
                                    >
                                        自定义渲染,点击关闭
                                    </Button>
                                </div>
                            );
                        }
                    }
                ]}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Custom Menu</Button>
            </PopMenu>
        );
        await act(async () => {
            fireEvent.mouseOver(getByText('Custom Menu'));
            await sleep(500);
            expect(document.querySelector(`.${$prefixCls}-pop-menu`)).toBeInTheDocument();
            fireEvent.click(getByText('自定义渲染,点击关闭'));
            await sleep(500);
            expect(document.querySelector(`.${$prefixCls}-pop-menu.component-popover-hidden`)).toBeInTheDocument();
        });
    });
});
