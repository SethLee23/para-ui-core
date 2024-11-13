/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';
import {ReactNode} from "react";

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
        name: 'paddingRight',
        desc: '横向padding设置',
        type: 'number | string',
        default: '40'
    },
    {
        name: 'layout',
        desc: '布局',
        type: 'horizontal | vertical',
        default: 'horizontal'
    },
    {
        name: 'border',
        desc: '是否展示边框',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'title',
        desc: '标题',
        type: 'TitleProps | string'
    },
    {
        name: 'list',
        desc: '列表配置',
        type: 'DescriptionsListProps[]'
    },
    {
        name: 'column',
        desc: '每一列默认等分数',
        type: 'number'
    },
    {
        name: 'collapse',
        desc: '是否折叠,默认不折叠',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'defaultOpen',
        desc: '是否展开，默认不展开,渲染首次',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'open',
        desc: '是否展开，默认不展开,外部控制',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'collapsedHeight',
        desc: '收起状态最小高度',
        type: 'string | number',
        default: '60'
    },
    {
        name: 'onCollapse',
        desc: '折叠回调',
        type: '(bol: boolean) => void'
    },
];

export const apiListData: RowsData = [
    {
        name: 'label',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'content',
        desc: '内容',
        type: 'ReactNode'
    },
    {
        name: 'column',
        desc: '占比列，默认占比1',
        type: 'number'
    }
];
export default apiData;
