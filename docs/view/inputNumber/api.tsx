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
        name: 'labelMode',
        desc: '标题在外,还是在内',
        type: 'outside | inside',
        default: 'outside'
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
        name: 'labelSign',
        desc: '标题提示',
        type: 'ReactNode'
    },
    {
        name: 'placeholder',
        desc: '提示语',
        type: 'ReactNode'
    },
    {
        name: 'btnMode',
        desc: '按钮模式 左右/上下/无',
        type: 'lr | tb | none'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabledTooltip',
        desc: '禁用提示',
        type: 'TooltipProps'
    },
    {
        name: 'disabledAdd',
        desc: '禁用加',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabledReduce',
        desc: '禁用减',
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
        type: 'number | null'
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'number | null'
    },
    {
        name: 'step',
        desc: '间隔',
        type: 'number'
    },
    {
        name: 'max',
        desc: '最大值',
        type: 'number'
    },
    {
        name: 'min',
        desc: '最小值',
        type: 'number'
    },
    {
        name: 'keyboard',
        desc: '是否启用键盘快捷行为',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'readOnly',
        desc: '只读',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'formatter',
        desc: '指定输入框展示值的格式',
        type: '(value: number | string, info: {\n' +
            '        userTyping: boolean;\n' +
            '        input: string;\n' +
            '    }) => string'
    },
    {
        name: 'parser',
        desc: '指定从 formatter 里转换回数字的方式，和 formatter 搭配使用',
        type: '(displayValue: string) => number'
    },
    {
        name: 'autoFocus',
        desc: '是否得到焦点',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'addonBefore',
        desc: '前缀',
        type: 'ReactNode'
    },
    {
        name: 'addonAfter',
        desc: '后缀',
        type: 'ReactNode'
    },
    {
        name: 'onChange',
        desc: '改变输入框',
        type: '(value: number | null) => void'
    },
    {
        name: 'onEnter',
        desc: '回车事件',
        type: '(event: React.KeyboardEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onBlur',
        desc: '失去焦点',
        type: '(event: React.FocusEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onFocus',
        desc: '得到焦点',
        type: '(event: React.FocusEvent<HTMLInputElement>) => void'
    }
];

export default apiData;
