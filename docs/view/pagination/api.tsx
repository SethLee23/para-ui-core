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
        desc: '模式',
        type: 'simple | complex | PaginationLayout[]',
        default: 'simple'
    },
    {
        name: 'pagerType',
        desc: '分页模式 按钮/数字',
        type: 'btn | num',
        default: 'num'
    },
    {
        name: 'flippingArrow',
        desc: '方向键layout，默认全有',
        type: 'PaginationFlippingArrow[]'
    },
    {
        name: 'autoType',
        desc: '自适应模式 只有type=complex生效',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'resizeLine',
        desc: '重新计算换行不换行 只有type=complex生效',
        type: 'string | number'
    },
    {
        name: 'total',
        desc: '总数',
        type: 'number',
        default: '0'
    },
    {
        name: 'rowsPerPage',
        desc: '每页行数',
        type: 'number[]',
        default: '[10, 20, 30]'
    },
    {
        name: 'currentRowsPerPage',
        desc: '当前选中每页行数',
        type: 'number',
        default: '10'
    },
    {
        name: 'page',
        desc: '当前页数',
        type: 'number',
        default: '1'
    },
    {
        name: 'pageMaxLimit',
        desc: '当前页数最大限制',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'skipFunc',
        desc: '跳转页数',
        type: '(num?: number, skipValue?: number) => void',
    },
    {
        name: 'changePage',
        desc: '改变页数',
        type: '(num?: number) => void'
    },
    {
        name: 'changeRowsPerPage',
        desc: '改变每页行数',
        type: '(num: number) => void'
    }
];
export default apiData;
