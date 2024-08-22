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
        name: 'type',
        desc: '类型',
        type: '\'border\' | \'none\' | \'fill\'',
        default: 'fill'
    },
    {
        name: 'marginBottom',
        desc: '下边距',
        type: 'string',
        default: '10px'
    },
    {
        name: 'list',
        desc: '数据',
        type: 'SortBoxListItemProps[]'
    },
    {
        name: 'deleteSurplus',
        desc: '删除多余字段selected,chosen,',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'onSort',
        desc: '排序事件',
        type: '(list: SortBoxListItemProps[]) => void'
    }
];
export default apiData;
