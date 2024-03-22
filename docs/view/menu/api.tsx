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
        name: 'color',
        desc: '颜色',
        type: 'deep | light',
        default: 'deep'
    },
    {
        name: 'expansion',
        desc: '展开 / 收起',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'selectMenu',
        desc: '当前选中菜单',
        type: 'string'
    },
    {
        name: 'shrinkOthers',
        desc: '选中菜单,是否收起其他展开项',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'showExpansion',
        desc: '显示收缩按钮',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'logoProps',
        desc: 'logo配置',
        type: 'LogoProps'
    },
    {
        name: 'menuListProps',
        desc: '菜单配置',
        type: 'MenuListProps'
    },
    {
        name: 'footerExpansionProps',
        desc: '尾部展开参数',
        type: 'FooterExpansionProps'
    },
    {
        name: 'onClickExpansion',
        desc: '展开事件',
        type: '(bol: boolean) => void'
    },
    {
        name: 'onClickMenu',
        desc: '点击菜单',
        type: '(item: MenuChildrenProps | false) => void'
    }
];

export const apiDataLogoProps: RowsData = [
    {
        name: 'className',
        desc: '样式class',
        type: 'string'
    },
    {
        name: 'expansion',
        desc: '展开 / 收起',
        type: 'boolean'
    },
    {
        name: 'render',
        desc: '自定义内容',
        type: 'ReactNode'
    }
];

export const apiDataMenuProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'color',
        desc: '颜色',
        type: 'deep | light'
    },
    {
        name: 'expansion',
        desc: '展开 / 收起',
        type: 'boolean'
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
        name: 'onClickMenu',
        desc: '点击菜单',
        type: '(item: MenuChildrenProps | false) => void'
    },
    {
        name: 'shrinkOthers',
        desc: '选中菜单,是否收起其他展开项',
        type: 'boolean'
    },
    {
        name: 'jumpIcon',
        desc: '菜单分享icon',
        type: 'ReactNode'
    },
    {
        name: 'onClickJump',
        desc: '点击菜单分享',
        type: '(item: MenuChildrenProps) => void'
    }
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
    {
        name: 'shrinkOthers',
        desc: '选中菜单,是否收起其他展开项',
        type: 'boolean'
    },
    {
        name: 'jumpIcon',
        desc: '菜单分享icon',
        type: 'ReactNode'
    },
    {
        name: 'onClickJump',
        desc: '点击菜单分享',
        type: '(item: MenuChildrenProps) => void'
    }
];

export const apiDataFooterExpansionProps: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'expansion',
        desc: '展开 / 收起',
        type: 'boolean'
    },
    {
        name: 'expandIcon',
        desc: '展开图标',
        type: 'ReactNode'
    },
    {
        name: 'shrinkIcon',
        desc: '收起图标',
        type: 'ReactNode'
    },
    {
        name: 'render',
        desc: '自定义尾部',
        type: 'ReactNode'
    },
    {
        name: 'clickExpansion',
        desc: '展开事件',
        type: '(bol: boolean) => void'
    },
    {
        name: 'version',
        desc: '版本号',
        type: 'ReactNode'
    }
]

export default apiData;
