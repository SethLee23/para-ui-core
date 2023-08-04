/**
 * @author Hanz
 * @date 2022/1/24 下午4:32
 * @description button api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'text',
        desc: '文本',
        type: 'ReactNode'
    },
    {
        name: 'status',
        desc: '状态',
        type:  `'info' | 'success' | 'warning' | 'error' | 'completed'`,
        default: 'info'
    },
    {
        name: 'icon',
        desc: '自定义状态图标',
        type: 'ReactNode|"success"|"error"',
    },
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'React.CSSProperties'
    }
];

export default apiData;
