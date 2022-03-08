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
        name: 'defaultActiveKey',
        desc: '初始化选中面板的 key',
        type: 'Array<string | number> | string | number'
    },
    {
        name: 'activeKey',
        desc: '当前激活 tab 面板的 key',
        type: 'Array<string | number> | string | number'
    },
    {
        name: 'accordion',
        desc: '手风琴模式',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'collapsible',
        desc: '所有子面板是否可折叠或指定可折叠触发区域',
        type: 'header | disabled'
    },
    {
        name: 'destroyInactivePanel',
        desc: '销毁折叠隐藏的面板',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'expandIcon',
        desc: '自定义切换图标',
        type: '(panelProps: PanelProps) => React.ReactNode'
    },
    {
        name: 'expandIconPosition',
        desc: '设置图标位置',
        type: 'left | right | undefined',
        default: 'left'
    },
    {
        name: 'onChange',
        desc: '切换面板的回调',
        type: '(key: string | string[]) => void'
    }
];

export const apiDataPanel: RowsData = [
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
        name: 'key',
        desc: '对应 activeKey',
        type: 'string | number'
    },
    {
        name: 'header',
        desc: '面板头内容',
        type: 'ReactNode'
    },
    {
        name: 'collapsible',
        desc: '是否可折叠或指定可折叠触发区域',
        type: 'header | disabled'
    },
    {
        name: 'showArrow',
        desc: '是否展示当前面板上的箭头',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'forceRender',
        desc: '被隐藏时是否渲染 DOM 结构',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'extra',
        desc: '被自定义渲染每个面板右上角的内容',
        type: 'ReactNode'
    }
];

export default apiData;
