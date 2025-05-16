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
        name: 'rowKey',
        desc: '指定每行key',
        type: 'string',
        default: 'id'
    },
    {
        name: 'config[]',
        desc: '组件配置项',
        type: 'IConfig'
    },
    {
        name: 'filterConfig',
        desc: '筛选配置项',
        type: 'IConfig[]'
    },
    {
        name: 'valueList',
        desc: '表单值集合',
        type: '{id: string, [name: string]: any}[]'
    },
    {
        name: 'errors',
        desc: '表单错误集合, id和valueList中的一一对应',
        type: '{id: string, [name: string]: any}[]'
    },
    {
        name: 'isSort',
        desc: '是否需要支持排序,默认不支持',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'isFilter',
        desc: '是否支持筛选组件，默认不支持',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'titleMode',
        desc: '标题模式 none 不显示标题， single 只显示第一列标题， all 每列都显示标题',
        type: 'none | single | all',
        default: 'all'
    },
    {
        name: 'disabledAdd',
        desc: '禁用新增标识',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabledAddTooltip',
        desc: '禁用提示',
        type: 'TooltipProps'
    },
    {
        name: 'icon',
        desc: '列之间icon',
        type: 'ReactNode'
    },
    {
        name: 'deleteDisable',
        desc: '隐藏删除icon, string[] 指定某些行隐藏删除按钮, 入参为valueList中的id集合',
        type: 'string[]'
    },
    {
        name: 'singleTitle',
        desc: '自定义单个标题名称，一般和titleMode=single配置使用',
        type: '{label: ReactNode, required: boolean}'
    },
    {
        name: 'initValue',
        desc: '新增项行表单的默认值',
        type: 'Record<string, any>'
    },
    {
        name: 'onChange',
        desc: '表单回调触发事件，valueList更新后的值集合，currentItem当前操作表单项，一般用于校验',
        type: '(valueList: IValueList[], currentItem?:{name?:string, id: string, value?: any, rowIndex?:number }) => void'
    },
    {
        name: 'onAdd',
        desc: '新增事件回调，valueList更新后的值集合， errors错误集合， 新增一行表单，默认会新增该行的错误信息',
        type: '(valueList: IValueList[], errors: IErrors[]) => void,'
    },
    {
        name: 'deleteRender',
        desc: '自定义删除',
        type: '(index: number, item: IValueList, valueList: IValueList[]) => ReactNode'
    },
    {
        name: 'onDelete',
        desc: '删除表单行事件，valueList更新后的值集合，errors错误集合， 删除一行表单， 默认该行的错误信息也会删除',
        type: '(valueList: IValueList[], errors: IErrors[]) => void,'
    },
    {
        name: 'onFilter',
        desc: '筛选回调, 分别是表单名，选中的表单项集合，更新后的值集合，更新后的错误集合',
        type: '(data: {name: string, checkedVal?: string[], valueList?: IValueList[], errors?: IErrors[]}) => void'
    },
    {
        name: 'onSort',
        desc: '排序事件，排序后的值集合，交换顺序的行id集合',
        type: '(newValueList: IValueList[], swapIds?: number[]) => void'
    },
    {
        name: 'popoverClassName',
        desc: '筛选器弹出框样式',
        type: 'string'
    },
    {
        name: 'operationButtons',
        desc: '自定义操作按钮配置',
        type: 'IOperationButton[]'
    },
    {
        name: 'keepLastItem',
        desc: '保留最后一项不允许删除',
        type: 'boolean',
        default: 'true'
    },
];
export const apiDataProps: RowsData = [
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'name',
        desc: '字段名',
        type: 'string'
    }, {
        name: 'inputType',
        desc: '组件类型,对应组件库组件类型，custom: 自定义组件',
        type: 'TextField | Select | Switch | InputNumber | InputLang | ComboSelect | DatePicker | custom'
    }, {
        name: 'customRender',
        desc: '渲染自定义组件',
        type: '(name:string, rowIndex: number, valueList: IValueList[], errors?: IErrors[]) => ReactNode'
    }, {
        name: 'isDisabled',
        desc: '禁用置灰组件',
        type: 'boolean | ((rowIndex: number, name: string, valueList?: IValueList) => boolean)'
    }, {
        name: 'isFixed',
        desc: '固定字段， true不显示在筛选器中, false: 显示在筛选器中',
        type: 'boolean'
    }, {
        name: 'text',
        desc: '用于switch组件中的label参数',
        type: 'ReactNode | ((rowIndex: number, name: string, valueList: IValueList[]) => ReactNode),'
    }, {
        name: 'required',
        desc: '该列对应的字段是否必填',
        type: 'string'
    }, {
        name: 'list',
        desc: 'select组件下拉列表数据，若某一列的每一行的下拉列表数据一致， 则只需传入数组，若需要自定义任意下拉列表数据，则传入函数',
        type: '((rowIndex: number, id: string, name: string, valueList: IValueList[]) => any[]) | any[]'
    }, {
        name: 'labelProps',
        desc: '标题参数',
        type: 'LabelProps'
    }, {
        name: 'otherProps',
        desc: '组件其他样式,返回每个组件的样式',
        type: '每个组件的props'
    }, {
        name: '说明',
        desc: '根据组件类型可以传入组件库对应组件的参数',
        type: 'TextFieldProps | SelectProps | SwitchProps | InputNumberProps | InputLangProps | ComboSelectProps | DatePickerProps'
    }
]

export const apiDataOperationButtons: RowsData = [
    {
        name: 'key',
        desc: '按钮唯一标识',
        type: 'string',
        required: true
    },
    {
        name: 'icon',
        desc: '按钮图标',
        type: 'ReactNode',
        required: true
    },
    {
        name: 'text',
        desc: '按钮文本',
        type: 'string'
    },
    {
        name: 'disabled',
        desc: '按钮是否禁用',
        type: 'boolean | ((rowIndex: number, item: IValueList, valueList: IValueList[]) => boolean)'
    },
    {
        name: 'onClick',
        desc: '按钮点击事件',
        type: '(rowIndex: number, item: IValueList, valueList: IValueList[]) => void',
        required: true
    },
    {
        name: 'render',
        desc: '自定义渲染按钮',
        type: '(rowIndex: number, item: IValueList, valueList: IValueList[]) => ReactNode'
    },
    {
        name: 'className',
        desc: '按钮样式类名',
        type: 'string'
    },
    {
        name: 'tooltip',
        desc: '按钮提示信息',
        type: 'TooltipProps'
    },
    {
        name: 'order',
        desc: '按钮排序，0: 删除按钮之前，1: 删除按钮与排序按钮之间，2: 排序按钮之后，3或其他: 最后位置',
        type: 'number',
        default: '3'
    }
];

export default apiData;
