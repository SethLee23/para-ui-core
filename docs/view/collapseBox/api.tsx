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
        name: 'collapsedHeight',
        desc: '收起状态最小高度',
        type: 'string | number',
        default: '0px'
    },
    {
        name: 'unmountOnExit',
        desc: '收起时是否不渲染子节点',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'timeout',
        desc: '动画时间',
        type: 'auto | number | { appear?: number | undefined; enter?: number | undefined; exit?: number | undefined }',
        default: 'auto'
    }
];

export default apiData;
