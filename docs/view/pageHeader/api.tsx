/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'selectMenu',
        desc: '当前选中菜单',
        type: 'string'
    },
    {
        name: 'leftRender',
        desc: '左侧自定义内容',
        type: 'ReactNode'
    },
    {
        name: 'menuListProps',
        desc: '菜单配置',
        type: 'MenuListProps'
    },
    {
        name: 'footerProps',
        desc: '尾部参数',
        type: 'FooterProps'
    },
    {
        name: 'onClickMenu',
        desc: '点击菜单',
        type: '(item: MenuChildrenProps | false) => void'
    },
];

export const apiDataFooterProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'backSelfcareProps',
        desc: '返回自助参数',
        type: 'BackSelfcareProps'
    },
    {
        name: 'languageProps',
        desc: '语言参数',
        type: 'LanguageProps'
    },
    {
        name: 'btnListProps',
        desc: '按钮list',
        type: 'BtnListProps'
    },
    {
        name: 'userProps',
        desc: '用户参数',
        type: 'UserProps'
    },
    {
        name: 'render',
        desc: '自定义',
        type: 'ReactNode'
    }
];

export const apiDataBackSelfcareProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'label',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'icon',
        desc: '图标',
        type: 'ReactNode'
    },
    {
        name: 'render',
        desc: '自定义',
        type: 'ReactNode'
    },
    {
        name: 'onClick',
        desc: '点击事件',
        type: '(e: any) => void'
    },
];

export const apiDataLanguageProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'selectLang',
        desc: '当前选中的语言',
        type: 'string'
    },
    {
        name: 'language',
        desc: '语言列表',
        type: '{\n' +
            '    /** 图标 */\n' +
            '    icon?: ReactNode;\n' +
            '    /** 文字 */\n' +
            '    label?: ReactNode;\n' +
            '    /** 值 */\n' +
            '    value?: string;\n' +
            '\n' +
            '    [name: string]: any\n' +
            '}[]'
    },
    {
        name: 'render',
        desc: '自定义',
        type: 'ReactNode'
    },
    {
        name: 'onClick',
        desc: '点击事件',
        type: '(val: any, item: LanguageItemProps) => void'
    },
];

export const apiDataBtnListProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'list',
        desc: '按钮list',
        type: '{\n' +
            '    /** 图标 */\n' +
            '    icon?: ReactNode;\n' +
            '    /** 标题 */\n' +
            '    label?: ReactNode;\n' +
            '    /** 值 */\n' +
            '    value?: string;\n' +
            '    /** 标记 */\n' +
            '    sign?: boolean;\n' +
            '\n' +
            '    [name: string]: any\n' +
            '}[]'
    },
    {
        name: 'render',
        desc: '自定义',
        type: 'ReactNode'
    },
    {
        name: 'onClick',
        desc: '点击事件',
        type: '(item: BtnListItemProps, e: any) => void'
    },
];

export const apiDataUserProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'img',
        desc: '图片地址',
        type: 'string'
    },
    {
        name: 'imgRender',
        desc: 'imgRender',
        type: 'ReactNode'
    },
    {
        name: 'label',
        desc: '显示名',
        type: 'ReactNode'
    },
    {
        name: 'render',
        desc: '自定义',
        type: 'ReactNode'
    },
    {
        name: 'selectValue',
        desc: '下拉菜单选中的值',
        type: 'any'
    },
    {
        name: 'list',
        desc: '下拉菜单',
        type: '{\n' +
            '    /** 图标 */\n' +
            '    icon?: ReactNode;\n' +
            '    /** 标题 */\n' +
            '    label?: ReactNode;\n' +
            '    /** 值 */\n' +
            '    value?: string;\n' +
            '\n' +
            '    [name: string]: any;\n' +
            '}[]'
    },
    {
        name: 'onClick',
        desc: '点击事件',
        type: '(e: any) => void'
    },
    {
        name: 'onClickMenu',
        desc: '点击下拉菜单',
        type: '(val: any, item: UserListProps) => void'
    },
];

export const apiDataMenuListProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'list',
        desc: '菜单列表参数',
        type: 'MenuChildrenProps[]'
    },
    {
        name: 'selectMenu',
        desc: '当前选中菜单',
        type: 'string'
    },
    {
        name: 'moreCustomize',
        desc: '自定义更多内容',
        type: 'ReactNode'
    },
    {
        name: 'onClickMenu',
        desc: '点击菜单',
        type: '(item: MenuChildrenProps | false) => void'
    },
];

export const apiDataMenuChildrenProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'label',
        desc: '菜单名',
        type: 'ReactNode'
    },
    {
        name: 'type',
        desc: '菜单类型',
        type: 'redirect | router | iframe | snack | snackPage'
    },
    {
        name: 'path',
        desc: '菜单路径',
        type: 'string'
    },
    {
        name: 'href',
        desc: '菜单右键打开地址',
        type: 'string'
    },
    {
        name: 'icon',
        desc: '菜单图标',
        type: 'ReactNode'
    },
    {
        name: 'component',
        desc: '菜单组件',
        type: 'any'
    },
    {
        name: 'children',
        desc: '子菜单',
        type: 'MenuChildrenProps[]'
    },
    {
        name: 'children',
        desc: '子菜单',
        type: 'MenuChildrenProps[]'
    },
    {
        name: 'idMenuLast',
        desc: '菜单最后一层所有上下级 一条线',
        type: 'any'
    },
    {
        name: 'selectMenu',
        desc: '当前选中菜单',
        type: 'string'
    },
    {
        name: 'onClickMenu',
        desc: '点击菜单',
        type: '(item: MenuChildrenProps | false) => void'
    },
];

export default apiData;
