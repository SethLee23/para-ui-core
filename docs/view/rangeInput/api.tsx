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
        name: 'size',
        desc: '控件大小',
        type: 'small | medium | large',
        default: 'large'
    },
    {
        name: 'label',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'placeholder',
        desc: '提示语',
        type: 'ReactNode | [ReactNode, ReactNode]'
    },
    {
        name: 'warningMessage',
        desc: '警告提示语',
        type: 'ReactNode'
    },
    {
        name: 'warnTime',
        desc: '警告提示语消失时间',
        type: 'number',
        default: '2000'
    },
    {
        name: 'labelTooltip',
        desc: '提示语配置,看表单label组件用法',
        type: 'LabelTooltipProps'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean | [boolean, boolean]',
        default: 'false'
    },
    {
        name: 'disabledTooltip',
        desc: '禁用提示',
        type: 'TooltipProps | [TooltipProps, TooltipProps]'
    },
    {
        name: 'required',
        desc: '是否必填',
        type: 'boolean',
        default: 'false'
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
        type: 'ReactNode'
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: '[number | null, number | null]'
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: '[number | null, number | null]'
    },
    {
        name: 'separator',
        desc: '中间符号',
        type: 'ReactNode',
        default: '~'
    },
    {
        name: 'unit',
        desc: '单位',
        type: 'ReactNode'
    },
    {
        name: 'otherProps',
        desc: '输入框其他参数',
        type: '[InputNumberProps, InputNumberProps]'
    },
    {
        name: 'onChange',
        desc: '改变输入框',
        type: '(value: [number | null, number | null], index:number) => void'
    },
    {
        name: 'onEnter',
        desc: '回车事件',
        type: '(event: React.KeyboardEvent<HTMLInputElement>, index:number) => void'
    },
    {
        name: 'onBlur',
        desc: '失去焦点',
        type: '(event: React.FocusEvent<HTMLInputElement>, index:number) => void'
    },
    {
        name: 'onFocus',
        desc: '得到焦点',
        type: '(event: React.FocusEvent<HTMLInputElement>, index:number) => void'
    },
    {
        name: 'onEnter',
        desc: '回车',
        type: '(event: React.KeyboardEventHandler<HTMLInputElement>, index:number) => void'
    }
];
export default apiData;
