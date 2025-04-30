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
        name: 'langList',
        desc: '搜索提示语',
        type: 'string[]'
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
        name: 'placeholder',
        desc: '提示语',
        type: 'string'
    },
    {
        name: 'placeholderKey',
        desc: '提示语key',
        type: 'string'
    },
    {
        name: 'placeholderValue',
        desc: '提示语value',
        type: 'string'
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
        name: 'error',
        desc: '是否错误模式',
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
        type: 'ReactNode'
    },
    {
        name: 'required',
        desc: '是否必填',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'popoverClassName',
        desc: '弹出框样式class',
        type: 'string'
    },
    {
        name: 'limitLength',
        desc: '长度限制',
        type: 'number',
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: '{[name: string]: string}'
    },
    {
        name: 'value',
        desc: '值 受控',
        type: '{[name: string]: string}'
    },
    {
        name: 'typeOutput',
        desc: '输出类型',
        type: '\'string\' | \'object\''
    },
    {
        name: 'i18n',
        desc: 'i18n标识',
        type: 'boolean'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: any) => void'
    }
];
export default apiData;
