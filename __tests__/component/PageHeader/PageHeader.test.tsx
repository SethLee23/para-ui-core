import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import PageHeader from '../../../src/PageHeader';
import InfoCircle from "@para-ui/icons/InfoCircle";
import LanguageChinese from "@para-ui/icons/Chinese";
import LanguageEnglish from "@para-ui/icons/English";
import Voice from "@para-ui/icons/Remind";
import Quit from "@para-ui/icons/Off";
import {MenuListProps} from "../../../src/PageHeader/interface";
import Application from "@para-ui/icons/Application";

describe('PageHeader Component', () => {
    it('PageHeader correctly', () => {
        let menuPath: string;
        let selfcareBol: boolean = false;
        let helpBol: boolean = false;
        let userBol: boolean = false;
        let btnType: string;
        let language: string;
        const Test = () => {
            const [menuId, setMenuId] = useState<string>('');
            const [selectLang, setSelectLang] = useState<string>('zh');
            const menu: MenuListProps[] = [
                {
                    label: "默认跳转",
                    type: "redirect",
                    path: "/",
                    icon: <Application />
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
                    label: "菜单",
                    type: "router",
                    path: "/caidan",
                    icon: "Application",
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
                        }
                    ]
                }
            ]

            const clickMenu = (item: any) => {
                menuPath = item.path;
                setMenuId(item.path);
            }

            const onClickLang = (val: string, item: any) => {
                language = val;
                setSelectLang(val);
            }

            const clickBtn = (item: any) => {
                btnType = item.label;
            }

            const clickHelp = () => {
                helpBol = true;
            }

            const clickSelfcare = () => {
                selfcareBol = true;
            }

            const clickUser = () => {
                userBol = true;
            }

            return (
                <PageHeader
                    leftRender={'当前菜单'}
                    menuListProps={{
                        list: menu
                    }}
                    selectMenu={menuId}
                    onClickMenu={clickMenu}
                    footerProps={
                        {
                            backSelfcareProps: {
                                //icon: <ArrowRightFull />,
                                label: '前往后台',
                                onClick: clickSelfcare
                            },
                            helpProps: {
                                label: '帮助',
                                icon: <InfoCircle />,
                                onClick: clickHelp
                            },
                            languageProps: {
                                selectLang: selectLang,
                                language: [
                                    {
                                        label: '中文',
                                        icon: <LanguageChinese />,
                                        value: 'zh'
                                    },
                                    {
                                        label: '英文',
                                        icon: <LanguageEnglish />,
                                        value: 'en'
                                    }
                                ],
                                onClick: onClickLang
                            },
                            btnListProps: {
                                list: [
                                    {
                                        label: '消息',
                                        icon: <Voice />,
                                        sign: true
                                    },
                                    {
                                        label: '退出',
                                        icon: <Quit />
                                    }
                                ],
                                onClick: clickBtn
                            },
                            userProps: {
                                label: '林海东',
                                onClick: clickUser
                            }
                        }
                    }
                />
            )
        }
        const {container} = render(<Test />)
        const backBtn = container.querySelector('.back-btn > button')!;
        fireEvent.click(backBtn);
        expect(selfcareBol!).toBe(true);
        const helpBtn = container.querySelector('.help-btn')!;
        fireEvent.click(helpBtn);
        expect(helpBol!).toBe(true);
        const btnFirst = container.querySelector('.btn-list-item:first-child')!;
        fireEvent.click(btnFirst);
        expect(btnType!).toBe('消息')
        const btnLast = container.querySelector('.btn-list-item:last-child')!;
        fireEvent.click(btnLast);
        expect(btnType!).toBe('退出')
        const userDom = container.querySelector('.logo')!;
        fireEvent.click(userDom);
        expect(userBol).toBe(true);
        act(() => {
            const languageBtn = container.querySelector('.language-item')!;
            fireEvent.mouseOver(languageBtn);
            setTimeout(() => {
                const menuItem = document.querySelector('.menu-popover-item:first-child')!;
                fireEvent.click(menuItem);
                expect(language!).toBe('zh');
            }, 300)
            jest.advanceTimersByTime(300);
            const menuFirst = container.querySelector('a:first-child')!;
            fireEvent.click(menuFirst);
            expect(menuPath!).toBe('/');
            const menuListItem = container.querySelector('.menu-box > div > .horizontal-menu-list-item:nth-child(2)')!;
            fireEvent.mouseOver(menuListItem);
            setTimeout(() => {
                const popoverItemDom = document.querySelector('.menu-item-popper-content .menu-item-popper-content-item:last-child')!;
                fireEvent.mouseOver(popoverItemDom);
                const btnDom = popoverItemDom.querySelector('.menu-item-popper-content-item-content')!;
                fireEvent.click(btnDom);
                expect(menuPath).toBe('/button2');
            }, 300)
            jest.advanceTimersByTime(300)
        })
        act(() => {
            const menuBox = container.querySelector('.horizontal-menu-list')!;
            Object.defineProperty(menuBox, 'scrollHeight', {value: 400});
            Object.defineProperty(menuBox, 'clientHeight', {value: 300});
            window.dispatchEvent(new Event('resize'));
            setTimeout(() => {
                const more: any = container.querySelector('svg[data-name=More]')!;
                expect(more).toBeInTheDocument();
                fireEvent.mouseOver(more?.parentNode?.parentNode);
                setTimeout(() => {
                    const menuLabel = screen.getByText('菜单');
                    expect(!!menuLabel).toBe(true);
                }, 300)
                jest.advanceTimersByTime(300);
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
    it('PageHeader simple', () => {
        let userLable: string;
        const Test = () => {
            const [selectLang, setSelectLang] = useState<string>('zh');
            const [userSelect, setUserSelect] = useState<string>('');

            const onClickLang = (val: string, item: any) => {
                setSelectLang(val);
            }

            const clickBtn = (item: any) => {

            }

            const clickUser = () => {
                console.log('点击用户')
            }

            const clickUserMenu = (val: any, item: any) => {
                setUserSelect(val);
                userLable = val;
            }

            return (
                <PageHeader
                    leftRender={'当前菜单'}
                    footerProps={
                        {
                            languageProps: {
                                selectLang: selectLang,
                                language: [
                                    {
                                        //label: '中文',
                                        icon: <LanguageChinese />,
                                        value: 'zh'
                                    },
                                    {
                                        //label: '英文',
                                        icon: <LanguageEnglish />,
                                        value: 'en'
                                    }
                                ],
                                onClick: onClickLang
                            },
                            btnListProps: {
                                list: [
                                    {
                                        //label: '消息',
                                        icon: <Voice />,
                                        sign: true
                                    },
                                    {
                                        //label: '退出',
                                        icon: <Quit />
                                    }
                                ],
                                onClick: clickBtn
                            },
                            userProps: {
                                label: '林海东',
                                list: [
                                    {
                                        label: '个人信息',
                                        icon: <LanguageChinese />,
                                        value: 'user',
                                        children: [
                                            {
                                                label: '个人信息1',
                                                value: 'user1',
                                                children: [
                                                    {
                                                        label: '个人信息11',
                                                        value: 'user11',
                                                    },
                                                    {
                                                        label: '个人信息21',
                                                        value: 'user21',
                                                    },
                                                ]
                                            },
                                            {
                                                label: '个人信息2',
                                                value: 'user2',
                                            },
                                        ]
                                    },
                                    {
                                        label: '安全管理',
                                        //icon: <LanguageEnglish/>,
                                        value: 'selasfd',
                                        children: [
                                            {
                                                label: '安全管理1',
                                                value: '安全管理1',
                                            },
                                            {
                                                label: '安全管理2',
                                                value: '安全管理2',
                                            },
                                        ]
                                    }
                                ],
                                selectValue: userSelect,
                                onClick: clickUser,
                                onClickMenu: clickUserMenu
                            }
                        }
                    }
                />
            )
        }
        const {container} = render(<Test />)
        const userDom = container.querySelector('.logo')!;
        act(() => {
            fireEvent.mouseOver(userDom);
            setTimeout(() => {
                const menuItem = document.querySelector('.menu-popover-item:first-child')!;
                fireEvent.mouseOver(menuItem);
                setTimeout(() => {
                    const menuItemChild: any = screen.getByText('个人信息2')!;
                    fireEvent.click(menuItemChild.parentNode);
                    expect(userLable).toBe('user2');
                }, 300)
                jest.advanceTimersByTime(300);
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
});
