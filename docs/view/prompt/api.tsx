/**
 * @author Hanz
 * @date 2022/2/15 下午2:26
 * @description help api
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
        name: 'type',
        desc: '信息类型',
        type: "'error' | 'success' | 'warn' | 'info'",
        default: 'info'
    },
    {
        name: 'status',
        desc: '状态',
        type: "'fixed' | 'feedback'",
        default: 'fixed'
    },
    {
        name: 'title',
        desc: '标题',
        type: 'string'
    },
    {
        name: 'content',
        desc: '内容',
        type: 'string | string[]'
    },
    {
        name: 'customContent',
        desc: '自定义内容',
        type: 'ReactNode'
    },
    {
        name: 'show',
        desc: '是否展示',
        type: 'boolean'
    },
    {
        name: 'closeIcon',
        desc: '是否展示关闭按钮',
        type: 'boolean'
    },
    {
        name: 'icon',
        desc: '自定义图标',
        type: 'ReactNode'
    },
    {
        name: 'onClose',
        desc: '关闭按钮回调',
        type: 'Function'
    },
    {
        name: 'outline',
        desc: '是否显示边框',
        type: 'boolean'
    },
    {
        name: 'hideIcon',
        desc: '是否隐藏图标',
        type: 'boolean',
        default: 'false'
    }
];
export default apiData;
