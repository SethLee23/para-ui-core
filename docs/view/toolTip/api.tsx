/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description toolTip api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'title',
        desc: '提示文字',
        type: `ReactNode`
    },
    {
        name: 'arrow',
        desc: '是否显示箭头',
        type: 'boolean',
        default: 'true'
    },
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
        name: 'visible/open',
        desc: '控制浮层显示',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'placement',
        desc: '位置',
        type: ` |'top'
                | 'left'
                | 'right'
                | 'bottom'
                | 'topLeft'
                | 'topRight'
                | 'bottomLeft'
                | 'bottomRight'
                | 'leftTop'
                | 'leftBottom'
                | 'rightTop'
                | 'rightBottom'`,
        default: 'top'
    },
    {
        name: 'arrowPointAtCenter',
        desc: '箭头是否指向目标元素中心',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'autoAdjustOverflow',
        desc: '被遮挡时自动调整位置',
        type: 'Boolean',
        default: 'true'
    },
    {
        name: 'followCursor',
        desc: '跟随光标移动',
        type: 'Boolean',
        default: 'false'
    },
    {
        name: 'defaultVisible',
        desc: '默认是否显示',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'destroyTooltipOnHide',
        desc: '关闭后是否销毁 Tooltip',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'getPopupContainer',
        desc: `浮层渲染节点，默认渲染到 body 上`,
        type: 'function(triggerNode)',
        default: '() => document.body'
    },
    {
        name: 'mouseEnterDelay',
        desc: '鼠标移入后延时多少才显示 Tooltip，单位：秒',
        type: `number`,
        default: '0.1'
    },
    {
        name: 'mouseLeaveDelay',
        desc: '鼠标移出后延时多少才隐藏 Tooltip，单位：秒',
        type: `number`,
        default: '0.1'
    },
    {
        name: 'overlayClassName',
        desc: '浮层类名',
        type: `string`,
    },
    {
        name: 'overlayStyle',
        desc: '浮层样式',
        type: `React.CSSProperties`,
    },
    {
        name: 'trigger',
        desc: '触发行为',
        type: `hover | focus | click | contextMenu`,
        default: 'hover'
    },
    {
        name: 'onVisibleChange',
        desc: '显示隐藏的回调',
        type: `(vis:boolean) => void`,
    }
];
export default apiData;
