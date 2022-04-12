import React from 'react';
import {IntlProvider} from "react-intl-hooks"; // 国际化
import Global from './context/global'
import Router from './Router';
import Menu from './components/layout/menu';
import Header from './components/layout/header';
import locales, {languages, defaultLocale, saveDefaultLocale} from './locale/index'
import ParaUIProvider from "src/ParauiProvider";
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
                                determine: '确定',
                                restoreDefault: '恢复默认'
                            },
                            ComboSelect: {
                                searchPlaceholder: '请输入',
                                cancel: '取消',
                                ok: '确定',
                                fullPath: '完整路径',
                                pleaseSelect: '请选择',
                            },
                            Modal: {
                                cancel: '取消',
                                ok: '确定',
                            },
                            Confirm: {
                                cancel: '取消',
                                ok: '确定',
                            },
                            PopConfirm: {
                                cancel: '取消',
                                ok: '确定',
                            },
                            Tree: {
                                loadMore: '加载更多',
                                add: '新增',
                                edit: '编辑',
                                disabled: '禁用',
                                delete: '删除',
                            },
                            Upload: {
                                uploadError: '上传失败',
                                uploading: '正在上传',
                                clickUploadFile: '点击上传文件',
                                dragFileUpload: '下载模板并完善信息后，可直接将文件拖拽到此处进行上传，支持格式：XLS、XLSX...',
                                add: '新增',
                                edit: '编辑',
                                disabled: '禁用',
                                delete: '删除',
                            },
                            DatePicker: {
                                lang: {
                                    placeholder: '请选择日期',
                                    yearPlaceholder: '请选择年份',
                                    quarterPlaceholder: '请选择季度',
                                    monthPlaceholder: '请选择月份',
                                    weekPlaceholder: '请选择周',
                                    rangePlaceholder: ['开始日期', '结束日期'],
                                    rangeYearPlaceholder: ['开始年份', '结束年份'],
                                    rangeMonthPlaceholder: ['开始月份', '结束月份'],
                                    rangeWeekPlaceholder: ['开始周', '结束周'],
                                    today: '选择今天',
                                    now: '当前时间',
                                    ok: '确 定'
                                },
                                timeLang: {
                                    placeholder: '请选择时间',
                                    rangePlaceholder: ['开始时间', '结束时间'],
                                },
                            },
                            Drawer: {
                                cancel: '取消',
                                ok: '确定'
                            },
                            Empty: {
                                noData: '暂无内容',
                                click: '，点击',
                                refresh: '刷新'
                            },
                            Querying: {
                                querying: '数据查询中'
                            },
                            Transfer: {
                                left: '左侧',
                                right: '右侧',
                                searchPlaceholder: '请输入搜索内容'
                            },
                            Cascader: {
                                placeholder: '请选择'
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
                                determine: 'Ok',
                                restoreDefault: 'Restore default'
                            },
                            ComboSelect: {
                                searchPlaceholder: 'Please enter',
                                cancel: 'Cancel',
                                ok: 'Ok',
                                fullPath: 'Full path',
                                pleaseSelect: 'Please select',
                            },
                            Modal: {
                                cancel: 'Cancel',
                                ok: 'Ok',
                            },
                            Confirm: {
                                cancel: 'Cancel',
                                ok: 'Ok',
                            },
                            PopConfirm: {
                                cancel: 'Cancel',
                                ok: 'Ok',
                            },
                            Tree: {
                                loadMore: 'Load more',
                                add: 'Add',
                                edit: 'Edit',
                                disabled: 'Disabled',
                                delete: 'Delete',
                            },
                            Upload: {
                                uploadError: 'Upload error',
                                uploading: 'Uploading',
                                clickUploadFile: 'Click to upload file',
                                dragFileUpload: 'After downloading the template and completing the information, you can directly drag and drop the file here to upload it. Supported formats: XLS, XLSX...',
                                add: 'Add',
                                edit: 'Edit',
                                disabled: 'Disabled',
                                delete: 'Delete',
                            },
                            DatePicker: {
                                lang: {
                                    placeholder: 'Select date',
                                    yearPlaceholder: 'Select year',
                                    quarterPlaceholder: 'Select quarter',
                                    monthPlaceholder: 'Select month',
                                    weekPlaceholder: 'Select week',
                                    rangePlaceholder: ['Start date', 'End date'],
                                    rangeYearPlaceholder: ['Start year', 'End year'],
                                    rangeMonthPlaceholder: ['Start month', 'End month'],
                                    rangeWeekPlaceholder: ['Start week', 'End week'],
                                    today: 'Today',
                                    now: 'Now',
                                    ok: 'Ok'
                                },
                                timeLang: {
                                    placeholder: 'Select time',
                                    rangePlaceholder: ['Start time', 'End time'],
                                },
                            },
                            Drawer: {
                                cancel: 'Cancel',
                                ok: 'Ok'
                            },
                            Empty: {
                                noData: 'No Data',
                                click: ',Click to ',
                                refresh: 'refresh'
                            },
                            Querying: {
                                querying: 'Data querying'
                            },
                            Transfer: {
                                left: 'Left',
                                right: 'Right',
                                searchPlaceholder: 'Please enter the search content'
                            },
                            Cascader: {
                                placeholder: 'Please select'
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
