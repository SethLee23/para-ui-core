/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description toolTip api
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
export default apiData;
