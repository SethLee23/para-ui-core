/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description message api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'info',
        desc: 'info 消息框',
        type: '(config: string | MsgTypeProps, duration?: number): void'
    },
    {
        name: 'warn',
        desc: 'warn 消息框',
        type: '(config: string | MsgTypeProps, duration?: number): void'
    },
    {
        name: 'error',
        desc: 'error 消息框',
        type: '(config: string | MsgTypeProps, duration?: number): void'
    },
    {
        name: 'success',
        desc: 'success 消息框',
        type: '(config: string | MsgTypeProps, duration?: number): void'
    },
    {
        name: 'destroy',
        desc: '销毁方法，Message.clear, Message.destroyAll为兼容写法',
        type: '() => void'
    }
];

export const msgTypePropsData: RowsData = [
    {
        name: 'text',
        desc: '消息文本',
        type: 'string'
    },
    {
        name: 'icon',
        desc: '图标',
        type: 'any'
    },
    {
        name: 'maxCount',
        desc: '最大显示数',
        type: 'number'
    },
    {
        name: 'desc',
        desc: '描述',
        type: 'string'
    },
    {
        name: 'hideIcon',
        desc: '隐藏默认图标',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'className',
        desc: 'className',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'React.CSSProperties'
    },
    {
        name: 'html',
        desc: '是否启用html渲染内容',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'close',
        desc: '是否强制显示关闭按钮，默认自动当延迟关闭事件为0或null时自动显示',
        type: 'boolean'
    },
];

export default apiData;
