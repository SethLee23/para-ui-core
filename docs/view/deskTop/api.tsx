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
        name: 'data',
        desc: '拖拽列表数据',
        type: 'Array<any>'
    },
    {
        name: 'sort',
        desc: '排序数据',
        type: '{ [key: string]: mapProps }'
    },
    {
        name: 'onSort',
        desc: '排序回调事件',
        type: '(data: any) => void'
    },
    {
        name: 'onClick',
        desc: '点击事件回调',
        type: '(data: any) => void'
    }
];
export default apiData;
