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
        desc: '收起出现的位置',
        type: '\'left\' | \'right\' | \'top\' | \'bottom\'',
        default: 'left'
    },
    {
        name: 'defaultContent',
        desc: '普通展示数据',
        type: 'React.ReactNode'
    },
    {
        name: 'displayContent',
        desc: '显示隐藏的数据',
        type: 'React.ReactNode'
    },
    {
        name: 'open',
        desc: '展开还是收起',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'zoomLength',
        desc: '允许缩放的长度',
        type: 'number',
        default: '0'
    },
    {
        name: 'unit',
        desc: '单位',
        type: 'string',
        default: 'px'
    },
    {
        name: 'showLabel',
        desc: '展开按钮显示文字',
        type: 'string'
    },
    {
        name: 'hideLabel',
        desc: '收起按钮展示文字',
        type: 'string'
    },
    {
        name: 'spacing',
        desc: '间距',
        type: 'number'
    },
    {
        name: 'onClickBtn',
        desc: '点击回调 bol 显示/展开',
        type: '(bol?: boolean) => void'
    },
    {
        name: 'onClickBtn',
        desc: '点击回调 bol 显示/展开',
        type: '(bol?: boolean, duration?: number) => void'
    },
    {
        name: 'onDragEnd',
        desc: '拖拽结束事件',
        type: '() => void'
    }
];
export default apiData;
