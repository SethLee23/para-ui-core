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
        name: 'onClickItem',
        desc: '点击菜单',
        type: '(ops: listOptions) => void'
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
