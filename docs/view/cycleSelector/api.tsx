/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'value',
        desc: '值',
        type: 'CycleSelectorValueProps'
    },
    {
        name: 'disabled',
        desc: '禁用',
        type: 'boolean'
    },
    {
        name: 'disabledDate',
        desc: '禁用日期',
        type: '(date: Dayjs) => boolean'
    },
    {
        name: 'disabledTime',
        desc: '禁用时间',
        type: 'DisabledTime<Dayjs>'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: CycleSelectorValueProps) => void'
    },
];
export default apiData;
