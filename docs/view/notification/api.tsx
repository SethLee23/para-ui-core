/**
 * @author Hanz
 * @date 2022/2/15 下午2:26
 * @description notification api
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
        name: 'bottom',
        desc: '消息从底部弹出时，距离底部的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'btn',
        desc: '自定义关闭按钮',
        type: 'ReactNode'
    },
    {
        name: 'closeIcon',
        desc: '自定义关闭图标',
        type: 'ReactNode'
    },
    {
        name: 'description',
        desc: '通知提醒内容，必选',
        type: 'ReactNode'
    },
    {
        name: 'duration',
        desc: '默认 5 秒后自动关闭，配置为 null 则不自动关',
        type: 'number'
    },
    {
        name: 'getContainer',
        desc: '配置渲染节点的输出位置',
        type: '() => HTMLElement',
        default: '() => document.body'
    },
    {
        name: 'icon',
        desc: '自定义图标',
        type: 'ReactNode'
    },
    {
        name: 'key',
        desc: '当前通知唯一标志',
        type: 'string'
    },
    {
        name: 'message',
        desc: '通知提醒标题，必选',
        type: 'ReactNode'
    },
    {
        name: 'placement',
        desc: '弹出位置，可选 topLeft topRight bottomLeft bottomRight',
        type: 'string',
        default: 'topRight'
    },
    {
        name: 'top',
        desc: '消息从顶部弹出时，距离顶部的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'left',
        desc: '消息从左侧弹出时，距离左侧的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'right',
        desc: '消息从右侧弹出时，距离左侧的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'onClick',
        desc: '点击通知时触发的回调函数',
        type: 'function'
    },
    {
        name: 'onClose',
        desc: '当通知关闭时触发',
        type: 'function'
    },
    {
        name: 'Notification.config',
        desc: '全局配置方法，options 详见全局配置参数',
        type: 'function(options)'
    },
    {
        name: 'Notification.close',
        desc: '关闭通知框',
        type: 'function(key)'
    },
    {
        name: 'Notification.destroy',
        desc: '全部销毁通知框',
        type: 'function()'
    }
];

export const configApiData: RowsData = [
    {
        name: 'bottom',
        desc: '消息从底部弹出时，距离底部的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'closeIcon',
        desc: '自定义关闭图标',
        type: 'ReactNode'
    },
    {
        name: 'duration',
        desc: '默认自动关闭延时，单位秒',
        type: 'number',
        default: '5'
    },
    {
        name: 'getContainer',
        desc: '配置渲染节点的输出位置',
        type: '() => HTMLElement',
        default: '() => document.body'
    },
    {
        name: 'placement',
        desc: '弹出位置，可选 topLeft topRight bottomLeft bottomRight',
        type: 'string',
        default: 'topRight'
    },
    {
        name: 'top',
        desc: '消息从顶部弹出时，距离顶部的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'left',
        desc: '消息从左侧弹出时，距离左侧的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'right',
        desc: '消息从右侧弹出时，距离左侧的位置，单位像素',
        type: 'number',
        default: '20'
    },
    {
        name: 'maxCount',
        desc: '最大显示数, 超过限制时，最早的消息会被自动关闭',
        type: 'number'
    }
];

export default apiData;
