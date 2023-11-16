import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import PageHeader from 'src/PageHeader';
import {MenuListProps, PageHeaderProps} from 'src/PageHeader/interface';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import ArrowRightFull from '@para-ui/icons/RightCircleF';
import LanguageChinese from "@para-ui/icons/Chinese";
import LanguageEnglish from "@para-ui/icons/English";
import Voice from "@para-ui/icons/Remind";
import Quit from "@para-ui/icons/Off";
import InfoCircle from "@para-ui/icons/InfoCircle";
import Application from "@para-ui/icons/Application";
import {basicPageHeader} from './codeString';
import apiData, {
    apiDataFooterProps,
    apiDataBackSelfcareProps,
    apiDataLanguageProps,
    apiDataBtnListProps,
    apiDataUserProps,
    apiDataMenuListProps,
    apiDataMenuChildrenProps
} from './api';
import './index.scss';

const img = require('../../assets/2.png');

const ParaPageHeader: FunctionComponent = () => {
    const [menuId, setMenuId] = useState<string>('');
    const [selectLang, setSelectLang] = useState<string>('zh');
    const [userSelect, setUserSelect] = useState<string>('');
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
        console.log(item)
        setMenuId(item.path);
    }

    const onClickLang = (val: string, item: any) => {
        console.log(item)
        setSelectLang(val);
    }

    const clickBtn = (item: any) => {
        console.log(item)
    }

    const clickHelp = () => {
        console.log('帮组')
    }

    const clickSelfcare = () => {
        console.log('点击自助服务');
    }

    const clickUser = () => {
        console.log('点击用户')
    }

    const clickUserMenu = (val: any, item: any) => {
        console.log(item)
        setUserSelect(val)
    }

    return (
        <div className={'paraui-page-header-demo'}>
            <Title name={'页头'}>代码演示</Title>
            <CodeBox
                code={basicPageHeader}
                components={{PageHeader,InfoCircle,LanguageChinese,LanguageEnglish,Application,Quit,Voice,useState,ArrowRightFull, img}}
                title={'基本'}
                description={'基本。'}
            >
                <div className="page-header-box">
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
                                        /*{
                                            label: '退出',
                                            icon: <Quit />
                                        }*/
                                    ],
                                    onClick: clickBtn
                                },
                                userProps: {
                                    img: img,
                                    label: '林海东',
                                    onClick: clickUser
                                }
                            }
                        }
                    />
                </div>
                <div className="page-header-box">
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
                                    img: img,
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
                </div>
            </CodeBox>
            <APITable data={apiData} subTitle={'PageHeaderProps'} />
            <APITable data={apiDataMenuListProps} subTitle={'MenuListProps'} showApi={false} />
            <APITable data={apiDataMenuChildrenProps} subTitle={'MenuChildrenProps'} showApi={false} />
            <APITable data={apiDataFooterProps} subTitle={'FooterProps'} showApi={false} />
            <APITable data={apiDataBackSelfcareProps} subTitle={'BackSelfcareProps'} showApi={false} />
            <APITable data={apiDataLanguageProps} subTitle={'LanguageProps'} showApi={false} />
            <APITable data={apiDataBtnListProps} subTitle={'BtnListProps'} showApi={false} />
            <APITable data={apiDataUserProps} subTitle={'UserProps'} showApi={false} />
        </div>
    );
};

export default ParaPageHeader;
