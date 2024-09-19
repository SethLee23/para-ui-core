/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description toggleButton api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'type',
        desc: '按钮类型',
        type: 'outlined | icon',
        default: 'outlined'
    },
    {
        name: 'value',
        desc: '按钮选中的值',
        type: 'any'
    },
    {
        name: 'selected',
        desc: '按钮是否选中',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabled',
        desc: '不可用状态',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'width',
        desc: '宽度',
        type: 'number|string',
    },
    {
        name: 'style',
        desc: 'css样式',
        type: 'CSSProperties'
    },
    {
        name: 'onClick',
        desc: '点击时回调，',
        type: '(event: React.MouseEvent, value: any) => void'
    }
];

export const toggleButtonGroupApi: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'type',
        desc: '按钮类型',
        type: 'outlined | icon',
        default: 'outlined'
    },
    {
        name: 'exclusive',
        desc: '是否单选',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'toggleable',
        desc: '是否可切换选中项',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'value',
        desc: '按钮组选中值',
        type: 'any',
    },
    {
        name: 'data',
        desc: '按钮组数据',
        type: `{ label: string, value: any, icon?: ReactNode, selected?: boolean; disabled?: boolean;}[]`
    },
    {
        name: 'onChange',
        desc: '切换时回调，',
        type: '(event: React.MouseEvent, value: any) => void;'
    }
];

export default apiData;
