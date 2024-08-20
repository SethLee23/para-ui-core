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
        name: 'list',
        desc: '数据源',
        type: 'CardItemProps[]'
    },
    {
        name: 'boxShadow',
        desc: '是否带投影',
        type: 'boolean | string',
        default: 'false'
    },
    {
        name: 'border',
        desc: '是否边框',
        type: 'boolean | string',
        default: 'false'
    },
    {
        name: 'backgroundImage',
        desc: '背景图片',
        type: 'string',
    },
    {
        name: 'width',
        desc: '宽度与每行个数互斥',
        type: 'string',
        default: '300px'
    },
    {
        name: 'height',
        desc: '高度',
        type: 'string',
        default: '140px'
    },
    {
        name: 'lineNum',
        desc: '每行个数与宽度互斥',
        type: 'number | CardLineNumProps[]'
    },
    {
        name: 'marginRight',
        desc: '右间距',
        type: 'string',
        default: '20px'
    },
    {
        name: 'marginBottom',
        desc: '下间距',
        type: 'string',
        default: '20px'
    },
    {
        name: 'showMore',
        desc: '是否显示加载更多',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'moreRender',
        desc: '加载更多内容',
        type: 'ReactNode',
        default: '数据正在加载中…'
    },
    {
        name: 'loadingMoreRender',
        desc: '加载更多loading内容',
        type: 'ReactNode',
        default: '鼠标滚动，加载更多数据'
    },
    {
        name: 'onMore',
        desc: '加载更多事件',
        type: '() => Promise<void> | void'
    }
];
export default apiData;
