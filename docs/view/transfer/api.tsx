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
        desc: '数据源',
        type: 'Array<any>',
        default: '[]'
    },
    {
        name: 'value',
        desc: '当前选中的值',
        type: 'Array<any>',
        default: '[]'
    },
    {
        name: 'onChange',
        desc: '值改变时的回调',
        type: '(data: Array<any>) => void'
    },
    {
        name: 'titles',
        desc: '标题',
        type: 'Array<string>',
        default: '[\'左侧\', \'右侧\']'
    }
];
export default apiData;
