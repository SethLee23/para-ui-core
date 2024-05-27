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
        name: 'emptyProps',
        desc: '空状态属性',
        type: 'EmptyProps',
        default: '具体可以查看空状态组件用法'
    },
    {
        name: 'showSelect',
        desc: '是否显示下拉',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'allowClear',
        desc: '是否显示清空按钮',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'input',
        desc: '可输入回车',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'blurChangeValueBol',
        desc: '失去焦点改变值',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'size',
        desc: '尺寸',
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
        name: 'labelSign',
        desc: '标题提示',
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
        type: 'ReactNode'
    },
    {
        name: 'searchPlaceholder',
        desc: '搜索提示语',
        type: 'string'
    },
    {
        name: 'disabled',
        desc: '是否禁用,any[]禁用部分',
        type: 'boolean | any[]'
    },
    {
        name: 'disabledTooltip',
        desc: '禁用提示',
        type: 'TooltipProps'
    },
    {
        name: 'multiple',
        desc: '是否多选',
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
        name: 'list',
        desc: '下拉选项 {label: ReactNode, value: any, children: any[]}, 可以是单值数组,也可以是对象数组',
        type: 'any[]'
    },
    {
        name: 'renderContent',
        desc: '自定义渲染 item: 当前想数据 isContent: 是内容,还是下拉选项的每一项',
        type: '(item: any, isSelect: boolean) => ReactNode'
    },
    {
        name: 'selectCheckIcon',
        desc: '下拉选中是否有图标, 默认有',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'showName',
        desc: '显示名字段',
        type: 'string',
        default: 'label'
    },
    {
        name: 'showValue',
        desc: '取值字段',
        type: 'string',
        default: 'value'
    },
    {
        name: 'childrenName',
        desc: '下级字段',
        type: 'string',
        default: 'children'
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'any'
    },
    {
        name: 'value',
        desc: '选中值 多选时为数组 单选单值 受控',
        type: 'any'
    },
    {
        name: 'overLine',
        desc: '超出换行',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'search',
        desc: '是否有搜索',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'searchInputProps',
        desc: '搜索框的props, input的所有属性',
        type: '{ [name: string]: any }'
    },
    {
        name: 'searchModel',
        desc: '搜索模块',
        type: 'outside | inside',
        default: 'inside'
    },
    {
        name: 'selectPopoverClassName',
        desc: '下拉框className',
        type: 'string'
    },
    {
        name: 'morePopoverClassName',
        desc: '更多className',
        type: 'string'
    },
    {
        name: 'fetchSuggestions',
        desc: '返回输入建议的方法，仅当你的输入建议数据 resolve 时，通过调用 callback(data:[]) 来返回它',
        type: '(val: string, cb: (data: any[]) => void) => void'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: any) => void'
    },
    {
        name: 'onEnterInput',
        desc: '搜索框输入框回车事件',
        type: '(val: string) => void'
    },
    {
        name: 'onClear',
        desc: '点击清空内容回调',
        type: '() => void'
    }
];
export default apiData;
