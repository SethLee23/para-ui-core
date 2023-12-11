/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';
import {QuickReplyCodeListProps} from "../../../src/QuickReply";

export const apiDataList: RowsData = [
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
        name: 'rowKey',
        desc: '行唯一key,默认id',
        type: 'string',
        default: 'id'
    },
    {
        name: 'labelKey',
        desc: '显示值key, 默认label',
        type: 'string',
        default: 'label'
    },
    {
        name: 'valueKey',
        desc: '每行值的key,默认label',
        type: 'string',
        default: 'label'
    },
    {
        name: 'list',
        desc: '选项',
        type: 'QuickReplyCodeListProps[]'
    },
    {
        name: 'placeholder',
        desc: '提示语',
        type: 'string',
        default: '请输入'
    },
    {
        name: 'add',
        desc: '添加',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'limitLength',
        desc: '输入框长度限制',
        type: 'number'
    },
    {
        name: 'edit',
        desc: '编辑',
        type: 'boolean | string[]',
        default: 'true'
    },
    {
        name: 'del',
        desc: '删除',
        type: 'boolean | string[]',
        default: 'true'
    },
    {
        name: 'sort',
        desc: '排序',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'width',
        desc: '宽度,默认440px',
        type: 'number | string',
        default: '440px'
    },
    {
        name: 'minWidth',
        desc: '最小高度,默认200px',
        type: 'number | string',
        default: '200px'
    },
    {
        name: 'maxHeight',
        desc: '最大高度,默认320px',
        type: 'number | string',
        default: '320px'
    },
    {
        name: 'onChange',
        desc: '改变list',
        type: '(arr: QuickReplyCodeListProps[]) => void'
    },
    {
        name: 'onSelect',
        desc: '选择list',
        type: '(item: QuickReplyCodeListProps) => void'
    },
]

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
        name: 'rowKey',
        desc: '行唯一key,默认id',
        type: 'string',
        default: 'id'
    },
    {
        name: 'labelKey',
        desc: '显示值key, 默认label',
        type: 'string',
        default: 'label'
    },
    {
        name: 'valueKey',
        desc: '每行值的key,默认label',
        type: 'string',
        default: 'label'
    },
    {
        name: 'list',
        desc: '选项',
        type: 'QuickReplyCodeListProps[]'
    },
    {
        name: 'placeholder',
        desc: '提示语',
        type: 'string',
        default: '请输入'
    },
    {
        name: 'rows',
        desc: '输入框行',
        type: 'number'
    },
    {
        name: 'value',
        desc: '值, 可控',
        type: 'string'
    },
    {
        name: 'defaultValue',
        desc: '值, 不可控',
        type: 'string'
    },
    {
        name: 'quickReplyCodeProps',
        desc: '选择器参数',
        type: '(type: \'select\' | \'setting\') => QuickReplyCodeProps'
    },
    {
        name: 'renderQuickReplyBtn',
        desc: '快捷回复按钮',
        type: 'React.ReactNode'
    },
    {
        name: 'onChangeList',
        desc: '改变list',
        type: '(arr: QuickReplyCodeListProps[]) => void'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: string) => void'
    },
];

export default apiData;
