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
import 'dayjs/locale/zh-cn';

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
    const [localeUI] = React.useState({
        /**zh: {
            Pagination: {
                total: '共{total}条',
                barPage: '条/页',
                prevPage: '上一页',
                nextPage: '下一页',
                jumpTo: '前往',
                page: '页'
            },
            Select: {
                searchPlaceholder: '请输入搜索名',
                more: '更多'
            },
            Table: {
                empty: '清空',
                determine: '确定',
                restoreDefault: '恢复默认',
                serial: '序号',
                loadMore: '加载更多',
                refresh: '刷新',
                selectNum: '已选{num}项',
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
                cancel: '取消1',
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
                editImage: '编辑图片'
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
                    now: '此刻',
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
                searchPlaceholder: '请输入'
            },
            Cascader: {
                placeholder: '请选择'
            },
            Button: {
                moreActions: '更多操作'
            },
            SelectorPicker: {
                selected: '已选中',
                select: '请选择'
            },
            MultiBox: {
                add: '添 加',
            },
            DynamicMultiBox: {
                add: '添 加',
                titleForm: '表单配置 (非必填项)',
                default: '恢复默认',
                noData: '暂无其他属性'
            },
            FormItem:{
                choseFile:'选择文件',
                unEmpty:'{label}不能为空',
                maxLength:'最大长度不能超过{len}',
                minLength:'最小长度为{len}',
                unRule:'参数不符合校验规则{rule}',
                minValue:'最小值为{val}',
                maxValue:'最大值为{val}',
            }
        },
        en: {
            Pagination: {
                total: 'Total {total}',
                barPage: 'Bar/Page',
                prevPage: 'Prev',
                nextPage: 'Next',
                jumpTo: 'Go to',
                page: ' Page'
            },
            Select: {
                searchPlaceholder: 'Please enter a search name',
                more: 'More',
            },
            Table: {
                empty: 'Empty',
                determine: 'Ok',
                restoreDefault: 'Restore default',
                serial: 'Sort',
                loadMore: 'Load more',
                refresh: 'Refresh',
                selectNum: 'Selected {num} items',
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
                cancel: 'Cancel1',
                ok: 'Ok1',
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
                editImage: 'Edit image'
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
                searchPlaceholder: 'Please enter'
            },
            Cascader: {
                placeholder: 'Please select'
            },
            Button: {
                moreActions: 'More actions'
            },
            MultiBox: {
                add: 'Newly Added',
            },
            DynamicMultiBox: {
                add: 'Newly Added',
                titleForm: 'Form configuration (non mandatory)',
                default: 'Restore default',
                noData: 'There are currently no other attributes available'
            },
            FormItem:{
                choseFile:'Chose File',
                unEmpty:'{label} Cannot be empty',
                maxLength:'The maximum length cannot be exceeded{len}',
                minLength:'The minimum length cannot be exceeded{len}',
                unRule:'The parameter does not comply with the validation rule {rule}',
                minValue:'The minimum value is {val}',
                maxValue:'The maximum value is {val}',
            }
        }**/
    })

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
                    locale={localeUI}
                    /*componentsProps={{
                        Select: {
                           allowClear: true
                        },
                        TextField: {
                            allowClear: true
                        },
                        Empty: {
                            className: 'linhaidong'
                        },
                        Table: {
                            //rememberColumns: false
                        }
                    }}*/
                >
                    <Container
                        className={`para-react ${['/home', '/icons'].includes(router) ? 'para-react-padding' : ''}`}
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
