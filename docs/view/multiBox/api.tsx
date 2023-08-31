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
        name: 'placeholderKey',
        desc: '提示语key',
        type: 'ReactNode'
    },
    {
        name: 'placeholderValue',
        desc: '提示语value',
        type: 'ReactNode'
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'any[]'
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'any[]'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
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
        desc: '错误文本',
        type: 'ReactNode | ReactNode[]'
    },
    {
        name: 'required',
        desc: '是否必填',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: string[]) => void'
    },
    {
        name: 'fetchSuggestionsKey',
        desc: '键值索引匹配',
        type: '(val: string, cb: (data: any[]) => void) => void'
    },
    {
        name: 'fetchSuggestionsValue',
        desc: '值索引匹配',
        type: '(val: string, cb: (data: any[]) => void) => void'
    },
    {
        name: 'keyOtherProps',
        desc: '自定义键值Props',
        type: '(index: number, val: string) => TextFieldProps'
    },
    {
        name: 'valueOtherProps',
        desc: '自定义值Props',
        type: '(index: number, val: string) => TextFieldProps'
    }
];
export default apiData;
