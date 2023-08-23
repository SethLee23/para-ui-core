import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Menu from '../../../src/Menu';
import Application from "@para-ui/icons/Application";
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('Menu Component', () => {
    it('Menu correctly', () => {
        let menuPath: string;
        let expansionBol: boolean = true;
        const Test = () => {
            const [expansion, setExpansion] = useState<boolean>(true);
            const [menuId, setMenuId] = useState<string>('/audit11');
            const menu: any = [
                {
                    label: "默认跳转",
                    type: "redirect",
                    path: "/",
                    icon: <Application />,
                    badge: 1
                },
                {
                    label: "审计",
                    type: "audit",
                    path: "/audit",
                    icon: <Application />,
                    badge: 10,
                    children: [
                        {
                            label: "审计1",
                            type: "router",
                            path: "/audit1",
                            //icon: <Application/>,
                            badge: 99,
                            children: [
                                {
                                    label: "审计1-1",
                                    type: "router",
                                    path: "/audit11",
                                },
                                {
                                    label: "审计1-2",
                                    type: "router",
                                    path: "/audit12",
                                }
                            ]
                        }
                    ]
                },
                {
                    label: "按钮",
                    type: "router",
                    path: "/button",
                    children: [
                        {
                            label: "按钮1",
                            type: "router",
                            path: "/button1",
                            badge: 10,
                            icon: <Application />,
                            children: [
                                {
                                    label: "按钮1-1",
                                    type: "router",
                                    path: "/button11",

                                },
                                {
                                    label: "按钮1-2",
                                    type: "router",
                                    path: "/button12",
                                },
                                {
                                    label: "按钮1-3",
                                    type: "router",
                                    path: "/button13",
                                },
                                {
                                    label: "按钮1-4",
                                    type: "router",
                                    path: "/button14",
                                },
                                {
                                    label: "按钮1-5",
                                    type: "router",
                                    path: "/button15",
                                }
                            ]
                        },
                        {
                            label: "按钮2",
                            type: "router",
                            path: "/button2",
                        }
                    ]
                },
                {
                    label: "面包屑",
                    type: "router",
                    path: "/breadcrumbs",
                    icon: 'StartCircle'
                },
                {
                    label: <span>菜单</span>,
                    type: "router",
                    path: "/caidan",
                    //icon: "Application",
                    children: [
                        {
                            label: "菜单1",
                            type: "router",
                            path: "/caidan1",
                            icon: "Application"
                        },
                        {
                            label: "菜单2",
                            type: "router",
                            path: "/caidan2",
                            icon: "Application",
                            children: [
                                {
                                    label: "菜单2-1",
                                    type: "router",
                                    path: "/caidan21"
                                },
                                {
                                    label: "菜单2-2",
                                    type: "router",
                                    path: "/caidan22",
                                    icon: "Application",
                                    children: [
                                        {
                                            label: "菜单2-2-1",
                                            type: "router",
                                            path: "/caidan221",
                                            icon: "Application"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            label: "菜单3",
                            type: "router",
                            path: "/caidan3",
                            icon: "Application",
                            children: [
                                {
                                    label: "菜单3-1",
                                    type: "router",
                                    path: "/caidan31"
                                },
                                {
                                    label: "菜单3-2",
                                    type: "router",
                                    path: "/caidan32"
                                },
                                {
                                    label: "菜单3-3",
                                    type: "router",
                                    path: "/caidan33",
                                    children: [
                                        {
                                            label: "菜单3-3-1",
                                            type: "router",
                                            path: "/caidan331"
                                        },
                                        {
                                            label: "菜单3-3-1",
                                            type: "router",
                                            path: "/caidan332"
                                        },
                                    ]
                                },
                            ]
                        },
                        {
                            label: "菜单4",
                            type: "router",
                            path: "/caidan4",
                            icon: "Application"
                        },
                        {
                            label: "菜单5",
                            type: "router",
                            path: "/caidan5",
                            icon: "Application"
                        },
                        {
                            label: "菜单6",
                            type: "router",
                            path: "/caidan6",
                            icon: "Application"
                        },
                        {
                            label: "菜单7",
                            type: "router",
                            path: "/caidan7",
                            icon: "Application"
                        },
                        {
                            label: "菜单8",
                            type: "router",
                            path: "/caidan8",
                            icon: "Application"
                        },
                        {
                            label: "菜单9",
                            type: "router",
                            path: "/caidan9",
                            icon: "Application"
                        },
                        {
                            label: "菜单10",
                            type: "router",
                            path: "/caidan10",
                            icon: "Application"
                        },
                        {
                            label: '菜单11',
                            type: "router",
                            path: "/caidan11",
                            icon: "Application"
                        },
                    ]
                },
            ]

            const clickExpansion = (bol: boolean) => {
                expansionBol = bol;
                setExpansion(bol);
            }

            const clickMenu = (item: any) => {
                menuPath = item.path;
                setMenuId(item.path);
            }

            return (
                <Menu
                    color={"deep"}
                    logoProps={{
                        render: <div className="logo-render">
                            <span>派拉软件</span>
                        </div>
                    }}
                    menuListProps={{
                        list: menu
                    }}
                    footerExpansionProps={{
                        version: 'V1.0.0'
                    }}
                    expansion={expansion}
                    onClickExpansion={clickExpansion}
                    selectMenu={menuId}
                    onClickMenu={clickMenu}
                />
            )
        }
        const {container} = render(<Test />);

        act(() => {
            const menuItemFirst = container.querySelector('.vertical-menu-list-box-srcoll > .vertical-menu-list-item:first-child')!;
            const menuItemClickDom = menuItemFirst.querySelector('a')!;
            fireEvent.click(menuItemClickDom);
            expect(menuPath!).toBe('/');
            setTimeout(() => {
                const menuItemTwo = container.querySelector('.vertical-menu-list-box-srcoll > .vertical-menu-list-item:nth-child(2) > .vertical-menu-list-item-content')!;
                fireEvent.click(menuItemTwo);
                setTimeout(() => {
                    const collapseDom = container.querySelector('.vertical-menu-list-box-srcoll > .vertical-menu-list-item:nth-child(2) > .li-collapse')!;
                    expect(!!collapseDom).toBe(true);
                })
                jest.advanceTimersByTime(300)
            }, 300)
            jest.advanceTimersByTime(300);
            const footerBtn = container.querySelector('.footer-expansion > .icon > svg')!;
            fireEvent.click(footerBtn);
            expect(expansionBol).toBe(false);
            setTimeout(() => {
                const shrinkDom = container.querySelector('.menu-logo-shrink')!;
                expect(!!shrinkDom).toBe(true);
                const menuItemShrinkFirst = container.querySelector('.vertical-menu-list-box-srcoll > .vertical-menu-list-item-shrink:first-child')!;
                fireEvent.mouseOver(menuItemShrinkFirst);
                setTimeout(() => {
                    fireEvent.mouseLeave(menuItemShrinkFirst);
                });
                jest.advanceTimersByTime(300)
                const menuItemShrinkTwo = container.querySelector('.vertical-menu-list-box-srcoll > .vertical-menu-list-item-shrink:nth-child(3)')!;
                fireEvent.mouseOver(menuItemShrinkTwo);
                setTimeout(() => {
                    const content = document.querySelector('.menu-item-popper-content')!;
                    fireEvent.mouseLeave(content);
                }, 300)
                jest.advanceTimersByTime(300);
                fireEvent.mouseOver(menuItemShrinkTwo);
                setTimeout(() => {
                    const itemDom1: any = screen.getByText('按钮1');
                    fireEvent.mouseOver(itemDom1.parentNode.parentNode)
                    setTimeout(() => {
                        const itemDom11: any = screen.getByText('按钮1-1');
                        fireEvent.mouseOver(itemDom11.parentNode.parentNode);
                    }, 300)
                    jest.advanceTimersByTime(300);
                    setTimeout(() => {
                        const itemDom: any = screen.getByText('按钮2');
                        expect(!!itemDom).toBe(true);
                        fireEvent.click(itemDom.parentNode.parentNode);
                        fireEvent.mouseEnter(itemDom.parentNode.parentNode);
                        expect(menuPath).toBe("/button2");
                        const menuItemShrinkFirst = container.querySelector('.vertical-menu-list-box-srcoll > .vertical-menu-list-item-shrink:first-child')!;
                        fireEvent.click(menuItemShrinkFirst)
                        expect(menuPath).toBe("/");
                    }, 300);
                    jest.advanceTimersByTime(300);
                }, 300)
                jest.advanceTimersByTime(300);
            }, 300)
            jest.advanceTimersByTime(300);
        })
        act(() => {
            let flag = true;
            const menuBox = container.querySelector('.vertical-menu-list')!;
            const scrollDom = container.querySelector('.vertical-menu-list-box-srcoll')!;
            Object.defineProperty(scrollDom, 'style', {value: {transform: 'translate3d(0px, 0px, 0px)'}});
            Object.defineProperty(scrollDom, 'getBoundingClientRect', {
                value: () => {
                    return {
                        height: 400
                    }
                }
            });
            Object.defineProperty(scrollDom.parentNode, 'getBoundingClientRect', {
                value: () => {
                    return {
                        height: flag ? 200 : 500
                    }
                }
            });
            fireEvent.wheel(menuBox, {deltaY: 100});
            setTimeout(() => {
                const scrollTop = container.querySelector('.scroll-top')!;
                expect(!!scrollTop).toBe(true);
                const scrollTopBtn = container.querySelector('span')!;
                fireEvent.click(scrollTopBtn);
                fireEvent.wheel(menuBox, {deltaY: -100});
                setTimeout(() => {
                    const scrollBottom = container.querySelector('.scroll-bottom')!;
                    expect(!!scrollBottom).toBe(true);
                }, 300)
                jest.advanceTimersByTime(300);
                flag = false;
                fireEvent.wheel(menuBox, {deltaY: -100});
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
    it('Menu correctly', () => {
        let menuPath: string;
        let expansionBol: boolean = true;
        const Test = () => {
            const [expansion, setExpansion] = useState<boolean>(true);
            const [menuId, setMenuId] = useState<string>('/audit11');
            const menu: any = [
                {
                    label: "默认跳转",
                    type: "redirect",
                    path: "/",
                    icon: <Application />,
                    badge: 1
                },
                {
                    label: "审计",
                    type: "audit",
                    path: "/audit",
                    icon: <Application />,
                    badge: 10,
                    children: [
                        {
                            label: "审计1",
                            type: "router",
                            path: "/audit1",
                            //icon: <Application/>,
                            badge: 99,
                            children: [
                                {
                                    label: "审计1-1",
                                    type: "router",
                                    path: "/audit11",
                                },
                                {
                                    label: "审计1-2",
                                    type: "router",
                                    path: "/audit12",
                                }
                            ]
                        }
                    ]
                },
                {
                    label: "按钮",
                    type: "router",
                    path: "/button",
                    children: [
                        {
                            label: "按钮1",
                            type: "router",
                            path: "/button1",
                            icon: <Application />,
                            children: [
                                {
                                    label: "按钮1-1",
                                    type: "router",
                                    path: "/button11",

                                },
                                {
                                    label: "按钮1-2",
                                    type: "router",
                                    path: "/button12",
                                },
                                {
                                    label: "按钮1-3",
                                    type: "router",
                                    path: "/button13",
                                },
                                {
                                    label: "按钮1-4",
                                    type: "router",
                                    path: "/button14",
                                },
                                {
                                    label: "按钮1-5",
                                    type: "router",
                                    path: "/button15",
                                }
                            ]
                        },
                        {
                            label: "按钮2",
                            type: "router",
                            path: "/button2",
                        }
                    ]
                },
                {
                    label: "面包屑",
                    type: "router",
                    path: "/breadcrumbs",
                    icon: 'StartCircle'
                },
                {
                    label: <span>菜单</span>,
                    type: "router",
                    path: "/caidan",
                    //icon: "Application",
                    children: [
                        {
                            label: "菜单1",
                            type: "router",
                            path: "/caidan1",
                            icon: "Application"
                        },
                        {
                            label: "菜单2",
                            type: "router",
                            path: "/caidan2",
                            icon: "Application",
                            children: [
                                {
                                    label: "菜单2-1",
                                    type: "router",
                                    path: "/caidan21"
                                },
                                {
                                    label: "菜单2-2",
                                    type: "router",
                                    path: "/caidan22",
                                    icon: "Application",
                                    children: [
                                        {
                                            label: "菜单2-2-1",
                                            type: "router",
                                            path: "/caidan221",
                                            icon: "Application"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            label: "菜单3",
                            type: "router",
                            path: "/caidan3",
                            icon: "Application",
                            children: [
                                {
                                    label: "菜单3-1",
                                    type: "router",
                                    path: "/caidan31"
                                },
                                {
                                    label: "菜单3-2",
                                    type: "router",
                                    path: "/caidan32"
                                },
                                {
                                    label: "菜单3-3",
                                    type: "router",
                                    path: "/caidan33",
                                    children: [
                                        {
                                            label: "菜单3-3-1",
                                            type: "router",
                                            path: "/caidan331"
                                        },
                                        {
                                            label: "菜单3-3-1",
                                            type: "router",
                                            path: "/caidan332"
                                        },
                                    ]
                                },
                            ]
                        },
                        {
                            label: "菜单4",
                            type: "router",
                            path: "/caidan4",
                            icon: "Application"
                        },
                        {
                            label: "菜单5",
                            type: "router",
                            path: "/caidan5",
                            icon: "Application"
                        },
                        {
                            label: "菜单6",
                            type: "router",
                            path: "/caidan6",
                            icon: "Application"
                        },
                        {
                            label: "菜单7",
                            type: "router",
                            path: "/caidan7",
                            icon: "Application"
                        },
                        {
                            label: "菜单8",
                            type: "router",
                            path: "/caidan8",
                            icon: "Application"
                        },
                        {
                            label: "菜单9",
                            type: "router",
                            path: "/caidan9",
                            icon: "Application"
                        },
                        {
                            label: "菜单10",
                            type: "router",
                            path: "/caidan10",
                            icon: "Application"
                        },
                        {
                            label: '菜单11',
                            type: "router",
                            path: "/caidan11",
                            icon: "Application"
                        },
                    ]
                },
            ]

            const clickExpansion = (bol: boolean) => {
                expansionBol = bol;
                setExpansion(bol);
            }

            const clickMenu = (item: any) => {
                menuPath = item.path;
                setMenuId(item.path);
            }

            return (
                <Menu
                    color={"light"}
                    logoProps={{
                        render: <div className="logo-render">
                            <span>派拉软件</span>
                        </div>
                    }}
                    menuListProps={{
                        list: menu
                    }}
                    footerExpansionProps={{
                        version: 'V1.0.0'
                    }}
                    expansion={expansion}
                    onClickExpansion={clickExpansion}
                    selectMenu={menuId}
                    onClickMenu={clickMenu}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-vertical-menu-light`)!;
        expect(!!dom).toBe(true);
    })
});
