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
        name: 'labelTooltip',
        desc: '提示语配置,看表单label组件用法',
        type: 'LabelTooltipProps'
    },
    {
        name: 'size',
        desc: '尺寸',
        type: 'small | medium | large',
        default: 'large'
    },
    {
        name: 'defaultChecked',
        desc: '默认值  有值不受控组件 初始化第一次',
        type: 'boolean'
    },
    {
        name: 'checked',
        desc: '默认值 有值受控组件',
        type: 'boolean'
    },
    {
        name: 'disabled',
        desc: '禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'indeterminate',
        desc: '半选',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'inputProps',
        desc: 'input身上的所有属性',
        type: 'object'
    },
    {
        name: 'onChange',
        desc: '改变事件',
        type: '(e: any, checked: boolean) => void'
    }
];

export const apiDataGroup: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'label',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'itemWidth',
        desc: '每个item的宽度',
        type: 'string'
    },
    {
        name: 'labelTooltip',
        desc: '提示语配置,看表单label组件用法',
        type: 'LabelTooltipProps'
    },
    {
        name: 'spacing',
        desc: '间距 只有在横向布局的时候生效',
        type: 'string',
        default: '28px'
    },
    {
        name: 'size',
        desc: '尺寸',
        type: 'small | medium | large',
        default: 'large'
    },
    {
        name: 'disabled',
        desc: '禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'required',
        desc: '是否必填',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'row',
        desc: '布局方式 横向/竖向',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'error',
        desc: '是否显示错误',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'hideErrorDom',
        desc: 'true 没有错误的时候,不渲染; false 都渲染;null 不渲染,直接返回null',
        type: 'boolean | null'
    },
    {
        name: 'helperText',
        desc: '错误提示',
        type: 'ReactNode',
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'any',
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'any',
    },
    {
        name: 'id',
        desc: '选中选值的key,默认name',
        type: 'string',
        default: 'name'
    },
    {
        name: 'list',
        desc: '选项数据',
        type: 'CheckboxProps[] | CheckboxProps[][]',
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: any, item?: ListProps) => void',
    }
]

export default apiData;
