/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description timeLine api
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
        name: 'data',
        desc: '时间轴数据源',
        type: `DataItem[]，interface DataItem {
            /** 时间轴点图标 */
            dotIcon?: ReactNode;
            /** 时间轴内容 */
            content: ReactNode;
            /** 是否禁用 */
            disabled?: boolean;
        }`,
    },
    {
        name: 'align',
        desc: '内容排列方向',
        type: 'alternate | left | right',
        default: 'left'
    },
    {
        name: 'className',
        desc: 'class',
        type: 'string'
    }
];
export default apiData;
