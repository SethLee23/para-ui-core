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
        desc: '大小',
        type: 'small | medium | large',
        default: 'large'
    },
    {
        name: 'type',
        desc: '类型',
        type: 'card | underline',
        default: 'card'
    },
    {
        name: 'cardNumber',
        desc: '卡片数量',
        type: 'number',
        default: '6'
    },
    {
        name: 'separator',
        desc: '分隔符 none不存在',
        type: 'ReactNode',
        default: '-'
    },
    {
        name: 'sendText',
        desc: '辅助文案',
        type: 'ReactNode',
    },
    {
        name: 'countdown',
        desc: '倒计时',
        type: 'number',
        default: '60'
    },
    {
        name: 'refreshCountdown',
        desc: '倒计时开始计时,不等于undefined就开始计时',
        type: 'number | undefined',
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'string[]',
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'string[]',
    },
    {
        name: 'inputProps',
        desc: '输入框props',
        type: '(index: number) => TextFieldProps',
    },
    {
        name: 'onChange',
        desc: '改变事件',
        type: '(val: string[]) => void',
    },
    {
        name: 'onFinish',
        desc: '最后一个输入框完成输入',
        type: '(val: string) => void',
    },
    {
        name: 'onReset',
        desc: '重新发送',
        type: '() => Promise<boolean> | boolean',
    },
];

export const apiDataInput: RowsData = [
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
        desc: '大小',
        type: 'small | medium | large',
        default: 'large'
    },
    {
        name: 'type',
        desc: '类型',
        type: 'btnIntegrated | btnSplit',
        default: 'btnIntegrated'
    },
    {
        name: 'label',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'placeholder',
        desc: '提示语',
        type: 'ReactNode'
    },
    {
        name: 'labelTooltip',
        desc: '提示语配置,看表单label组件用法',
        type: 'LabelTooltipProps'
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
        name: 'countdown',
        desc: '倒计时',
        type: 'number',
        default: '60'
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'string'
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'string'
    },
    {
        name: 'getCodeWidth',
        desc: '获取验证码宽度',
        type: 'string',
        default: '100px'
    },
    {
        name: 'inputProps',
        desc: '输入框props',
        type: 'TextFieldProps'
    },
    {
        name: 'onChange',
        desc: '输入框change',
        type: '(val: string) => void'
    },
    {
        name: 'onGetCode',
        desc: '获取验证码事件',
        type: '() => Promise<boolean> | boolean'
    },
];
export default apiData;
