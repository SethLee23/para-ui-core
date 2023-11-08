/**
 * @author Hanz
 * @date 2022/2/16 下午5:58
 * @description popConfirm api
 */
import { RowsData } from '../../components/apiTable';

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
        name: 'description',
        desc: '辅助说明',
        type: 'ReactNode'
    },
    {
        name: 'placement',
        desc: '位置，兼容旧写法',
        type: ` | 'top'
                | 'left'
                | 'right'
                | 'bottom'
                | 'topLeft'
                | 'topRight'
                | 'bottomLeft'
                | 'bottomRight'
                | 'leftTop'
                | 'leftBottom'
                | 'rightTop'
                | 'rightBottom'
                | 'bottom-end'
                | 'bottom-start'
                | 'left-end'
                | 'left-start'
                | 'right-end'
                | 'right-start'
                | 'top-end'
                | 'top-start'`,
        default: 'top-start'
    },
    {
        name: 'controllable',
        desc: '可控组件',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'open',
        desc: '是否显示弹框，controllable 为 true 时有效',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'showCancel',
        desc: '显示取消按钮',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'icon',
        desc: '自定义图标',
        type: 'ReactNode'
    },
    {
        name: 'actions',
        desc: '自定义底部按钮',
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
        name: 'okButtonDanger',
        desc: '确认按钮高危状态，开启后okButtonProps无法再设置按钮颜色',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'countdown',
        desc: '确认按钮倒计时状态，倒计时进行时按钮为禁用，倒计时完成后解除禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'countdownTime',
        desc: '确认按钮倒计时时长（单位是s），countdown启用后生效，默认5s',
        type: 'number',
        default: '5'
    },
    {
        name: 'getPopupContainer',
        desc: `浮层渲染节点，默认渲染到 body 上`,
        type: 'function(triggerNode)',
        default: '() => document.body'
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
        name: 'onClose',
        desc: '弹框关闭时回调',
        type: '() => void'
    },
    {
        name: 'onCountdownFinish',
        desc: '倒计时完成回调',
        type: '() => void'
    }
];
export default apiData;
