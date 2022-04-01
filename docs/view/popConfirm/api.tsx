/**
 * @author Hanz
 * @date 2022/2/16 下午5:58
 * @description popConfirm api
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
        name: 'trigger',
        desc: '触发方式',
        type: 'click | hover',
        default: 'click'
    },
    {
        name: 'type',
        desc: '确认框类型',
        type: `"success" | "info" | "error" | "warning"`,
        default: 'warning'
    },
    {
        name: 'title',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'content',
        desc: '内容',
        type: 'ReactNode'
    },
    {
        name: 'icon',
        desc: '自定义图标',
        type: 'ReactNode'
    },
    {
        name: 'okText',
        desc: '确认按钮文字',
        type: 'ReactNode',
        default: '确定'
    },
    {
        name: 'cancelText',
        desc: '取消按钮文字',
        type: 'ReactNode',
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
        name: 'onOk',
        desc: '点击确定回调',
        type: '() => void'
    },
    {
        name: 'onCancel',
        desc: '点击取消回调',
        type: '() => void'
    },
    {
        name: 'placement',
        desc: '确认框位置',
        type: `'bottom-end'
        | 'bottom-start'
        | 'bottom'
        | 'left-end'
        | 'left-start'
        | 'left'
        | 'right-end'
        | 'right-start'
        | 'right'
        | 'top-end'
        | 'top-start'
        | 'top';`,
        default: 'bottom'
    }
];
export default apiData;
