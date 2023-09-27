/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description modal api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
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
        name: 'open',
        desc: '对话框是否可见',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'title',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'header',
        desc: '自定义标题包括关闭按钮，header 使用时，title 失效',
        type: 'ReactNode'
    },
    {
        name: 'hideHeader',
        desc: '隐藏标题',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'actions',
        desc: '自定义底部内容',
        type: 'ReactNode'
    },
    {
        name: 'mask',
        desc: '是否开启遮罩',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'showActions',
        desc: '是否显示底部内容',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'onOk',
        desc: '点击确定回调',
        type: '() => void'
    },
    {
        name: 'onCancel',
        desc: '点击遮罩层或右上角叉或取消按钮的回调，返回 false 不关闭',
        type: '() => boolean | void;'
    },
    {
        name: 'okText',
        desc: '确定按钮文字',
        type: 'string',
        default: '确定'
    },
    {
        name: 'cancelText',
        desc: '取消按钮文字',
        type: 'string',
        default: '取消'
    },
    {
        name: 'okButtonProps',
        desc: 'ok 按钮 props',
        type: 'ButtonProps'
    },
    {
        name: 'cancelButtonProps',
        desc: 'cancel 按钮 props',
        type: 'ButtonProps'
    },
    {
        name: 'showCancel',
        desc: '是否显示取消按钮，showCancel 为 true 时，onCancel 为必填',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'size',
        desc: '对话框尺寸',
        type: `'sm' | 'md' | 'lg' | 'auto' | 'fullScreen'`,
        default: 'md'
    },
    {
        name: 'contentWidth',
        desc: '内容宽度',
        type: 'string | number'
    },
    {
        name: 'contentHeight',
        desc: '内容高度',
        type: 'string | number'
    },
    {
        name: 'contentStyle',
        desc: '内容样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'disableBackdropClick',
        desc: '是否禁用遮罩层点击',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'disableEscapeKeyDown',
        desc: '是否禁用 esc 键',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'disableEnforceFocus',
        desc: '是否禁用强制获取焦点',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'fullScreen',
        desc: '是否全屏',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'customizeSize',
        desc: '自定义对话框尺寸',
        type: 'CSSProperties'
    }
];
export default apiData;
