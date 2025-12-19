/**
 * @author Hanz
 * @date 2022/1/24 下午4:32
 * @description button api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'className',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'React.CSSProperties'
    },
    {
        name: 'label',
        desc: 'label',
        type: 'string',
    },
    {
        name: 'labelTooltip',
        desc: 'label 提示信息',
        type: 'LabelTooltipProps',
    },
    {
        name: 'required',
        desc: '是否必填',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabled',
        desc: '禁用选择器',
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
        desc: '错误状态',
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
        desc: '辅助文本',
        type: 'boolean',
    },
    {
        name: 'placeholder',
        desc: `占位符`,
        type: 'string',
        default: '请选择'
    },
    {
        name: 'multiple',
        desc: '是否多选',
        type: `boolean`,
        default: 'false'
    },
    {
        name: 'overLine',
        desc: '超出换行',
        type: `boolean`,
    },
    {
        name: 'allowClear',
        desc: '支持清楚',
        type: `boolean`,
        default: 'false'
    },
    {
        name: 'tagRender',
        desc: '自定义tag内容',
        type: `(item: any) => ReactNode`
    },
    {
        name: 'value',
        desc: '选中value',
        type: `Record<string,any>[] | Record<string,any>`
    },
    {
        name: 'defaultValue',
        desc: '默认值',
        type: `Record<string,any>[] | Record<string,any>`
    },
    {
        name: 'onClear',
        desc: '清除时回调',
        type: `() => void`
    },
    {
        name: 'onChange',
        desc: '值变化时触发',
        type: `(val: Record<string, any>[] | Record<string, any> | null, node: Record<string, any>, rowData: Record<string, any>) => void`
    },
    {
        name: 'selectorProps',
        desc: '选择器属性，参考Selector组件属性',
        type: `Omit<SelectorProps, 'layout' | 'disabled' | 'value' | 'defaultValue' | 'disabled' | 'onChange' | 'selectMode'>;`
    },
    {
        name: 'morePopoverClassName',
        desc: '选更多className',
        type: `string`
    },
    {
        name: 'overlayClassName',
        desc: '下拉框className',
        type: `string`
    },
];

export default apiData;
