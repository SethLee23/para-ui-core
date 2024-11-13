/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import { RowsData } from '../../components/apiTable';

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
        name: 'list',
        desc: '数据源列表',
        type: 'any[]'
    },
    {
        name: 'title',
        desc: '目录标题',
        type: 'string'
    },
    {
        name: 'scrollId',
        desc: '滚动盒子Id',
        type: 'string'
    },
    {
        name: 'children',
        desc: '内容',
        type: 'ReactNode'
    },
    {
        name: 'listClassName',
        desc: '目录区域类名',
        type: 'string'
    },
    {
        name: 'scrollClassName',
        desc: '内容区域类名',
        type: 'string'
    },
    {
        name: 'placement',
        desc: '目录位置',
        type: 'right | left',
        default: 'right'
    },
    {
        name: 'customPrefixIcon',
        desc: '',
        type: 'ReactNode'
    },
    {
        name: 'allExpanded',
        desc: '全部展开功能是否开启',
        type: 'boolean'
    },
    {
        name: 'search',
        desc: '是否带目录搜索',
        type: 'boolean'
    },
    {
        name: 'listWidth',
        desc: '目录列表宽度',
        type: 'number'
    }
];
export default apiData;
