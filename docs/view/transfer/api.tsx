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
        name: 'customKey',
        desc: '自定义key',
        type: 'string',
        default: 'key'
    },
    {
        name: 'disabled',
        desc: '禁用态',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'data',
        desc: '数据源',
        type: 'Array<ItemDataProps>',
        default: '[]'
    },
    {
        name: 'value',
        desc: '当前选中的值',
        type: 'Array<any>',
        default: '[]'
    },
    {
        name: 'trim',
        desc: '搜索是否去空格',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'multiple',
        desc: '是否多选',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'rightIcon',
        desc: '右侧渲染内容',
        type: '(item: ItemDataProps) => ReactNode'
    },
    {
        name: 'render',
        desc: '处理item',
        type: '(item: ItemDataProps) => void'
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
