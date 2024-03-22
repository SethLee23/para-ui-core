import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Menu from 'src/Menu';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import Application from '@para-ui/icons/Application'
import EditOutline from "@para-ui/icons/EditOutline";
import {basicMenu} from './codeString';
import apiData, {
    apiDataLogoProps,
    apiDataMenuProps,
    apiDataMenuChildrenProps,
    apiDataFooterExpansionProps
} from './api';
import ButtonGroup from "../../../src/ButtonGroup";
import './index.scss';

const img = require('../../assets/logo.png');

const ParaMenu: FunctionComponent = () => {

    const [expansion, setExpansion] = useState<boolean>(true);
    const [menuId, setMenuId] = useState<string>('');
    const [size, setSize] = useState<'small' | 'large'>('large');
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
                    label: "菜单11",
                    type: "router",
                    path: "/caidan11",
                    icon: "Application"
                },
            ]
        },
    ]

    const clickBtnSize = (item: any) => {
        setSize(item.value)
    }

    const clickExpansion = (bol: boolean) => {
        setExpansion(bol);
    }

    const clickMenu = (item: any) => {
        console.log(item);
        setMenuId(item.path);
    }

    return (
        <div className={`paraui-menu-demo paraui-menu-demo-${size}`}>
            <Title name={'菜单'}>代码演示</Title>
            <CodeBox
                code={basicMenu}
                title={'基本'}
                description={'基本。'}
                components={{Menu, ButtonGroup, Application, useState, img, EditOutline}}
            >
                <div style={{marginBottom: '20px'}}>
                    <ButtonGroup
                        mode={'text'}
                        onClick={clickBtnSize}
                        data={[
                            {
                                text: '小(small)',
                                value: 'small'
                            },
                            {
                                text: '大(large)',
                                value: 'large'
                            }
                        ]}
                    />
                </div>
                <div className={expansion ? 'menu-box' : 'menu-box menu-box-shrink'}>
                    <Menu
                        color={"deep"}
                        size={size}
                        logoProps={{
                            render: <div className="logo-render">
                                <img src={img} alt="" />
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
                </div>
                <div className={expansion ? 'menu-box' : 'menu-box menu-box-shrink'}>
                    <Menu
                        color={"light"}
                        size={size}
                        logoProps={{
                            render: <div className="logo-render">
                                <img src={img} alt="" />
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
                </div>
            </CodeBox>
            <APITable data={apiData} subTitle={'MenuProps'} />
            <APITable data={apiDataMenuProps} subTitle={'MenuListProps'} showApi={false} />
            <APITable data={apiDataMenuChildrenProps} subTitle={'MenuChildrenProps'} showApi={false} />
            <APITable data={apiDataLogoProps} subTitle={'LogoProps'} showApi={false} />
            <APITable data={apiDataFooterExpansionProps} subTitle={'FooterExpansionProps'} showApi={false} />
        </div>
    );
};

export default ParaMenu;
