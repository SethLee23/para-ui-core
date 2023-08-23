import React from 'react';
import {render, screen, fireEvent, act, within} from '@testing-library/react';
import Breadcrumbs, {listOptions} from '../../../src/Breadcrumbs';
import {$prefixCls} from "../../../src/GlobalContext/constant";

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

describe('Breadcrumbs Component', () => {
    it('Breadcrumbs correctly', () => {
        let menuItem: listOptions | undefined;
        const Test = () => {
            const clickItem = (item: listOptions) => {
                menuItem = item;
            }

            return (
                <Breadcrumbs list={list} isBack={true} onClickItem={clickItem} />
            )
        }
        const {container} = render(<Test />);
        const li = container.querySelector('li:first-child')!;
        fireEvent.click(li);
        expect(menuItem?.label).toBe('首级菜单');
        const backBtn = container.querySelector('.breadcrumbs-back-content')!;
        fireEvent.click(backBtn);
        expect(menuItem?.label).toBe('四级菜单');
        act(() => {
            let flag = true;
            const refDom = container.querySelector(`.${$prefixCls}-breadcrumbs`)!;
            const listDom = container.querySelector(`.breadcrumbs-list`)!;
            const backDom = container.querySelector(`.breadcrumbs-back`)!;
            Object.defineProperty(refDom, 'clientWidth', {
                get: () => {
                    if (flag) return 300;
                    return 200;
                }
            });
            Object.defineProperty(listDom, 'clientWidth', {value: 200});
            Object.defineProperty(backDom, 'clientWidth', {value: 50});
            window.dispatchEvent(new Event('resize'));
            setTimeout(() => {
                const moreDom = container.querySelector('.breadcrumbs-item-more');
                expect(moreDom).not.toBeInTheDocument();
            }, 300)
            jest.advanceTimersByTime(300)
            flag = false;
            window.dispatchEvent(new Event('resize'));
            setTimeout(() => {
                const moreDom1 = container.querySelector('.breadcrumbs-item-more');
                expect(moreDom1).toBeInTheDocument();
            }, 300)
            jest.advanceTimersByTime(300)
        })
    })
    it('Breadcrumbs isBack', () => {
        let menuItem: listOptions | undefined;
        const Test = () => {
            const clickItem = (item: listOptions) => {
                menuItem = item;
            }

            return (
                <Breadcrumbs list={list} isBack={false} onClickItem={clickItem} />
            )
        }
        const {container} = render(<Test />);
        const backBtn = container.querySelector('.breadcrumbs-back-content')!;
        expect(backBtn).not.toBeInTheDocument();
    })
    it('Breadcrumbs separator', () => {
        let menuItem: listOptions | undefined;
        const Test = () => {
            const clickItem = (item: listOptions) => {
                menuItem = item;
            }

            return (
                <Breadcrumbs separator={'-'} list={list} isBack={false} onClickItem={clickItem} />
            )
        }
        render(<Test />);
        // 在容器内查找相应的元素
        const elements = screen.queryAllByText('-');
        // 断言
        expect(elements.length).toBe(4);
    })
    it('Breadcrumbs disabled', () => {
        let menuItem: listOptions | undefined;
        const Test = () => {
            const list: listOptions[] = [
                {
                    label: '首级菜单',
                    disabled: true,
                },
                {
                    label: '二级菜单二级菜单二级菜单二级菜单',
                },
                {
                    label: '三级菜单'
                },
                {
                    label: '四级菜单'
                },
                {
                    label: '当前菜单'
                }
            ];

            const clickItem = (item: listOptions) => {
                menuItem = item;
            }

            return (
                <Breadcrumbs list={list} isBack={true} onClickItem={clickItem} />
            )
        }
        const {container} = render(<Test />);
        const li = container.querySelector('li:first-child')!;
        fireEvent.click(li);
        expect(menuItem).toBeUndefined();
    })
    it('Breadcrumbs backRender', () => {
        let menuItem: listOptions | undefined;
        const Test = () => {
            const clickItem = (item: listOptions) => {
                menuItem = item;
            }
            return (
                <Breadcrumbs separator={'-'} list={list} isBack={true} onClickItem={clickItem} backRender={(
                    <>
                        <span>返回上级</span>
                    </>
                )} />
            )
        }
        render(<Test />);
        const elements = screen.getByText('返回上级');
        expect(elements).toBeInTheDocument();
    })
});
