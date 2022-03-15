import React from 'react';
import {IntlProvider} from "react-intl-hooks"; // 国际化
import Global from './context/global'
import Router from './Router';
import Menu from './components/layout/menu';
import Header from './components/layout/header';
import locales, {languages, defaultLocale, saveDefaultLocale} from './locale/index'
import ParaUIProvider from "@para-ui/core/ParauiProvider";
import Container from "src/Container";
import {Message} from 'src/Message';
import {Confirm} from 'src/Modal';
import {SnackSDK} from "@para-snack/core";
import Interceptors from './config/interceptors';

// 全局拦截器
Interceptors(Message);

interface IProps {
    /** sdk */
    sdk: SnackSDK;
}

function App(props: IProps) {
    const {
        sdk
    } = props;
    // 国际化数据
    const [locale, setLocale] = React.useState<languages>((defaultLocale as languages));
    // 菜单数据
    const [menu, setMenu] = React.useState<Array<any>>([]);
    // 路由路径
    const [router, setRouter] = React.useState<string>(window.location.hash.split('#')[1] || '');
    // 存储所选语言
    React.useEffect(() => {
        saveDefaultLocale(locale);
    }, [locale]);
    return (
        <Global.Provider
            value={{
                sdk,
                setLocale,
                locales,
                locale,
                menu,
                setMenu,
                router,
                setRouter,
                Message,
                Confirm
            }}>
            <IntlProvider locale={locale} defaultLocale={(defaultLocale as languages)} messages={locales[locale].pack}>
                <ParaUIProvider
                    language={locale}
                    locale={{
                        zh: {
                            Pagination: {
                                total: '共{total}条',
                                linePerPage: '每页行数',
                                currentPage: '当前第{currentPage}页',
                                jumpTo: '跳转到',
                                page: '页'
                            },
                            Select: {
                                searchPlaceholder: '请输入搜索名',
                                selected: '已选中'
                            },
                            Table: {
                                reset: '重置',
                                determine: '确定'
                            }
                        },
                        en: {
                            Pagination: {
                                total: 'Total {total}',
                                linePerPage: 'Lines per page',
                                currentPage: 'Current page {CurrentPage}',
                                jumpTo: 'Jump to',
                                page: 'page'
                            },
                            Select: {
                                searchPlaceholder: 'Please enter a search name',
                                selected: 'Selected'
                            },
                            Table: {
                                reset: 'Reset',
                                determine: 'Ok'
                            }
                        }
                    }}
                >
                    <Container
                        className="para-react"
                        topStyle={{height: '60px'}}
                        type={"ltrb"}
                        left={<Menu/>}
                        right={<Router/>}
                        top={<Header/>}
                    />
                </ParaUIProvider>
            </IntlProvider>
        </Global.Provider>
    );
}

export default App;
