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
        name: 'status',
        desc: '状态',
        type: 'success | error | loading'
    },
    {
        name: 'icon',
        desc: '插画',
        type: 'ReactNode'
    },
    {
        name: 'title',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'subTitle',
        desc: '副标题',
        type: 'ReactNode'
    },
    {
        name: 'footer',
        desc: '底部',
        type: 'ReactNode'
    },
];
export default apiData;
