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
        type: `DataItem[]`,
    },
    {
        name: 'mode / align',
        desc: '内容排列方向',
        type: 'alternate | left | right | double',
        default: 'left'
    },
    {
        name: 'reverse',
        desc: '节点排序',
        type: 'boolean',
        default: 'false'
    }
];

export const dataItemApi: RowsData = [
    {
        name: 'dotIcon',
        desc: '时间轴点图标',
        type: 'ReactNode'
    },
    {
        name: 'content',
        desc: '时间轴内容',
        type: 'ReactNode'
    },
    {
        name: 'disabled',
        desc: '禁用某一项',
        type: 'boolean'
    }
];
export default apiData;
