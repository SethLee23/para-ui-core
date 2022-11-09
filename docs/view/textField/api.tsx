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
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'multiline',
        desc: '多行',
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
        name: 'labelSign',
        desc: '标题提示',
        type: 'ReactNode'
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'string | number'
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'string | number'
    },
    {
        name: 'autoFocus',
        desc: '是否得到焦点',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'autoComplete',
        desc: '浏览器自动填充',
        type: 'new-password | off | on'
    },
    {
        name: 'type',
        desc: '文本类型',
        type: 'text | password',
        default: 'text'
    },
    {
        name: 'rows',
        desc: '多行文本行',
        type: 'number',
        default: '2'
    },
    {
        name: 'resize',
        desc: '多行文本是否可拖动',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'rightIcon',
        desc: '右侧图标',
        type: 'ReactNode'
    },
    {
        name: 'showRightIcon',
        desc: '是否显示右边图标',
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
        name: 'limitLength',
        desc: '长度限制',
        type: 'number',
    },
    {
        name: 'selectPopoverClass',
        desc: '下拉框class样式名',
        type: 'string'
    },
    {
        name: 'showSelectName',
        desc: '下拉框显示字段',
        type: 'string',
        default: 'value'
    },
    {
        name: 'fetchSuggestions',
        desc: '返回输入建议的方法，仅当你的输入建议数据 resolve 时，通过调用 callback(data:[]) 来返回它, 返回的数据可以是对象数组,也可以是单值数组',
        type: '(val: string, cb: (data: any[]) => void) => void'
    },
    {
        name: 'renderSelectItem',
        desc: '渲染下拉子节点',
        type: '(item: any) => ReactNode'
    },
    {
        name: 'onSelect',
        desc: '选着下拉框',
        type: '(item: any) => void'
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
    },
    {
        name: 'onChange',
        desc: '改变输入框',
        type: '(event: React.ChangeEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onClickIcon',
        desc: '点击图标',
        type: '(event: React.PointerEvent<HTMLSpanElement>) => void'
    },
    {
        name: 'onKeydown',
        desc: '键盘按下',
        type: '(event: React.KeyboardEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onKeyUp',
        desc: '键盘抬起',
        type: '(event: React.KeyboardEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onEnter',
        desc: '回车事件',
        type: '(event: React.KeyboardEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onClickAddonBefore',
        desc: '点击前缀',
        type: '(event: React.MouseEvent<HTMLDivElement>) => void'
    },
    {
        name: 'onClickAddonAfter',
        desc: '点击后缀',
        type: '(event: React.MouseEvent<HTMLDivElement>) => void'
    },
    {
        name: 'onClear',
        desc: '点击清空内容回调',
        type: '() => void'
    }
];

export default apiData;
