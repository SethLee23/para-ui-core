/**
 * @author Hanz
 * @date 2022/2/15 下午2:26
 * @description popover api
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
        desc: '显示弹出框',
        type: `boolean`,
        default: 'false'
    },
    {
        name: 'anchorEl',
        desc: 'HTML元素或返回它的函数。用于设置popover的位置',
        type: `HTML element | func`
    },
    {
        name: 'action',
        desc: '命令式操作的参考。 目前仅支持 updatePosition() 动作',
        type: `ref`
    },
    {
        name: 'anchorOrigin',
        desc: `这是 popover 的 anchorEl 将附加到的锚点上的点。 当anchorReference 为“anchorPosition”时不使用。
            选项：垂直：[顶部、中心、底部]； 水平：[左，中，右]`,
        type: `
                { horizontal: 'center'
        | 'left'
        | 'right'
        | number, vertical: 'bottom'
        | 'center'
        | 'top'
        | number }`,
        default: `{ vertical: 'top', horizontal: 'left'}`
    },
    {
        name: 'anchorPosition',
        desc: '这是可用于设置弹出框位置的位置。 坐标相对于应用程序的客户区',
        type: '{ left: number, top: number }'
    },
    {
        name: 'onClose',
        desc: '关闭时回调',
        type: 'function'
    },
    {
        name: 'onEnter',
        desc: '在组件进入之前触发的回调',
        type: 'function'
    },
    {
        name: 'onEntered',
        desc: '在组件进入之后触发的回调',
        type: 'function'
    },
    {
        name: 'onExit',
        desc: '在组件退出之前触发回调',
        type: 'function'
    },
    {
        name: 'onExited',
        desc: '在组件退出之后触发的回调',
        type: 'function'
    }
];
export default apiData;
