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
        name: 'label',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'required',
        desc: '是否必填',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'labelSign',
        desc: '标题提示',
        type: 'ReactNode'
    },
    {
        name: 'tooltip',
        desc: '配置提示信息',
        type: 'ReactNode'
    },
    {
        name: 'tooltipType',
        desc: '提示类型 图标 / 线',
        type: 'line | icon'
    },
    {
        name: 'tooltipIcon',
        desc: '提示信息icon',
        type: 'ReactNode'
    },
    {
        name: 'placement',
        desc: '提示定位方向',
        type: 'top-start | bottom-end | bottom-start | bottom | left-end | left-start | left | right-end | right-start | right | top-end | top',
        default: '图标默认(bottom-start), 下划线默认(bottom)'
    },
    {
        name: 'arrow',
        desc: '提示箭头',
        type: 'boolean',
        default: 'false'
    }
];
export default apiData;
