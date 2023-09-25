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
        desc: '选项',
        type: 'any[]'
    },
    {
        name: 'showNum',
        desc: '指定渲染几项,存在这个参数,则不自适应',
        type: 'number'
    },
    {
        name: 'popoverClassName',
        desc: '下拉框样式',
        type: 'string'
    },
    {
        name: 'moreCustomize',
        desc: '自定义更多内容',
        type: 'ReactNode'
    },
    {
        name: 'hideMore',
        desc: '隐藏更多按钮',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'openMore',
        desc: '打开下拉框',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'anchorEl',
        desc: '定位元素',
        type: 'any'
    },
    {
        name: 'onCloseMore',
        desc: '关闭弹窗',
        type: '() => void'
    },
    {
        name: 'onShowMore',
        desc: '显示更多',
        type: '(bol: boolean) => void'
    },
    {
        name: 'trigger',
        desc: '更多触发方式',
        type: 'click | hover',
        default: 'click'
    },
    {
        name: 'placement',
        desc: '位置',
        type: 'TooltipPlacement',
        default: 'bottomLeft'
    }
];
export default apiData;
