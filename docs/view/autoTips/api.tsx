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
        name: 'tips',
        desc: '超出显示的内容',
        type: 'ReactNode'
    },
    {
        name: 'arrow',
        desc: '文字下拉提示箭头',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'beyondText',
        desc: '显示文字还是元素',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'placement',
        desc: '定位方向',
        type: 'top-start | bottom-end | bottom-start | bottom | left-end | left-start | left | right-end | right-start | right | top-end | top',
        default: 'bottom-start'
    },
    {
        name: 'tipMaxWidth',
        desc: '提示最大宽度',
        type: 'number | string'
    },
    {
        name: 'interactive',
        desc: '移入悬浮内容,不关闭',
        type: 'boolean',
        default: 'true'
    },
];
export default apiData;
