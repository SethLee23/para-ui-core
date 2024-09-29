import { RowsData } from '../../components/apiTable';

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
        name: 'disabled',
        desc: '禁用',
        type: 'boolean'
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'Record<string, any>'
    },
    {
        name: 'label',
        desc: 'label',
        type: "LabelProps['label']"
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: Record<string, any>) => void'
    },
    {
        name: 'list',
        desc: '格式化的列表',
        type: 'IArgvItem[]'
    },
    {
        name: 'onListChange',
        desc: '改变值',
        type: '(val: IArgvItem[]) => void'
    },
    {
        name: 'labelProps',
        desc: 'label属性',
        type: 'LabelProps'
    },
    {
        name: 'errors',
        desc: '错误',
        type: 'Record<string, string>[]'
    }
];
export default apiData;
