/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description tag api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'type',
        desc: '描边',
        type: 'normal | outline',
        default:'normal'
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'color',
        desc: '字体颜色',
        type: 'string'
    },
    {
        name: 'closable',
        desc: '可关闭',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'editable',
        desc: '是否可编辑',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'closeIcon',
        desc: '自定义关闭按钮',
        type: 'ReactNode'
    },
    {
        name: 'visible',
        desc: '是否显示标签',
        type: 'boolean'
    },
    {
        name: 'maxWidth',
        desc: '标签最大宽度',
        type: 'number'
    },
    {
        name: 'icon',
        desc: '设置图标',
        type: 'ReactNode'
    },
    {
        name: 'bordered',
        desc: '是否显示边框，',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'size',
        desc: '大小',
        type: 'small | large',
        default: 'small'
    },
    {
        name: 'onClose',
        desc: `关闭时回调函数`,
        type: '(event: React.MouseEvent) => void'
    },
    {
        name: 'editInputClassName',
        desc: `编辑输入框样式`,
        type: 'string'
    },
    {
        name: 'editInputWidth',
        desc: `编辑输入框宽度`,
        type: 'number'
    },
    {
        name: 'tipMaxWidth',
        desc: `autoTips 最大宽度`,
        type: 'number | string'
    },
    {
        name: 'marginBottom',
        desc: `下边距`,
        type: 'string'
    },
    {
        name: 'marginRight',
        desc: `右边距`,
        type: 'string'
    },
];
export const tagGroupApiData: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'inputWidth',
        desc: '添加输入框的宽度',
        type: 'number'
    },
    {
        name: 'data',
        desc: '标签组数据',
        type: '{ label: string; value: string; }[] | (string | number)[]'
    },
    {
        name: 'increased',
        desc: '开启动态添加标签',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'increasedTag',
        desc: '动态添加按钮，increased 为true 有效',
        type: `{
            /** 图标 */
            icon?: React.ReactNode;
            /** 文字 */
            text?: string;
        }`,
    },
    {
        name: 'defaultInputValue',
        desc: 'input 默认值，increased 为true 有效',
        type: 'string'
    },
    {
        name: 'bordered',
        desc: '是否显示边框',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'size',
        desc: '标签大小',
        type: 'small | large',
        default: 'small'
    },
    {
        name: 'onChange',
        desc: '标签变化时回调',
        type: '(tagData: TagItem[], value: string[]) => void;',
    },
    {
        name: 'marginBottom',
        desc: `下边距`,
        type: 'string',
        default: '8px'
    },
    {
        name: 'marginRight',
        desc: `右边距`,
        type: 'string',
        default: '8px'
    },
];

export default apiData;
