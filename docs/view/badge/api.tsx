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
        name: 'children',
        desc: '内容',
        type: 'ReactNode'
    },
    {
        name: 'sign',
        desc: '标记内容, 不传为圆点类型, null为不显示',
        type: 'ReactNode'
    },
    {
        name: 'backgroundColor',
        desc: '背景色',
        type: 'string'
    },
    {
        name: 'color',
        desc: '文字色',
        type: 'string'
    },
    {
        name: 'placement',
        desc: '定位方向',
        type: 'top-left | top-right | bottom-left | bottom-right',
        default: 'top-right'
    },
    {
        name: 'offset',
        desc: '偏移量',
        type: '[number,number]'
    }
];
export default apiData;
