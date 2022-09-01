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
        name: 'popoverClassName',
        desc: '弹出框样式class样式名',
        type: 'string'
    },
    {
        name: 'list',
        desc: '初始化数据',
        type: 'listOptions[]'
    },
    {
        name: 'separator',
        desc: '中间符号',
        type: 'string',
        default: '/'
    },
    {
        name: 'maxWidth',
        desc: '每一项最大宽度',
        type: 'string',
    },
    {
        name: 'isShrink',
        desc: '是否收缩',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'minNum',
        desc: '最后最少显示数',
        type: 'number',
        default: '2'
    },
    {
        name: 'isBack',
        desc: '是否显示返回',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'backRender',
        desc: '自定义返回内容',
        type: 'ReactNode'
    },
    {
        name: 'trigger',
        desc: '弹窗方式',
        type: '\'hover\' | \'click\'',
        default: 'hover'
    },
    {
        name: 'placement',
        desc: '弹窗方向',
        type: '\'top\'\n' +
            '        | \'left\'\n' +
            '        | \'right\'\n' +
            '        | \'bottom\'\n' +
            '        | \'topLeft\'\n' +
            '        | \'topRight\'\n' +
            '        | \'bottomLeft\'\n' +
            '        | \'bottomRight\'\n' +
            '        | \'leftTop\'\n' +
            '        | \'leftBottom\'\n' +
            '        | \'rightTop\'\n' +
            '        | \'rightBottom\'',
        default: 'bottomLeft'
    },
    {
        name: 'onClickItem',
        desc: '点击菜单',
        type: '(ops: listOptions) => void'
    },
    {
        name: 'onBack',
        desc: '点击返回',
        type: '() => void'
    }
];

export const apiDataList: RowsData = [
    {
        name: 'label',
        desc: '每一项显示名',
        type: 'ReactNode'
    },
    {
        name: 'maxWidth',
        desc: '每一项最大宽度',
        type: 'string'
    },
    {
        name: 'disabled',
        desc: '是否可点击',
        type: 'boolean',
        default: 'false'
    }
]

export default apiData;
