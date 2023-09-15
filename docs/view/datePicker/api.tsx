/**
 * @author Hanz
 * @date 2022/2/16 下午5:58
 * @description datePicker api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'allowClear',
        desc: '是否显示清除按钮',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'autoFocus',
        desc: '自动获取焦点',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'bordered',
        desc: '是否有边框',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'clearIcon',
        desc: '自定义的清除图标',
        type: 'ReactNode'
    },
    {
        name: 'dateRender',
        desc: '自定义日期单元格的内容',
        type: `(currentDate: dayjs, today: dayjs) => React.ReactNode`
    },
    {
        name: 'disabled',
        desc: '禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name:'disabledTooltip',
        desc: '禁用提示',
        type: 'Omit<TooltipProps, "title" | "children">'
    },
    {
        name: 'disabledDate',
        desc: '不可选择的日期',
        type: '(currentDate: dayjs) => boolean'
    },
    {
        name: 'dropdownClassName',
        desc: '额外的弹出层类名',
        type: 'string'
    },
    {
        name: 'getPopupContainer',
        desc: `浮层渲染节点，默认渲染到 body 上`,
        type: 'function(triggerNode)',
        default: '() => document.body'
    },
    {
        name: 'isolationPopupOnHide',
        desc: `关闭时是否把弹框定位至屏幕之外，隔离dom污染，默认false`,
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'inputReadOnly',
        desc: '设置输入框为只读（避免在移动设备上打开虚拟键盘）',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'open',
        desc: '控制弹层是否展开',
        type: 'boolean'
    },
    {
        name: 'showTime',
        desc: '增加时间选择功能',
        type: 'Object | boolean',
        default: 'TimePicker Options'
    },
    {
        name: 'panelRender',
        desc: '自定义渲染面板',
        type: '(panelNode) => ReactNode'
    },
    {
        name: 'picker',
        desc: '设置选择器类型',
        type: 'date | week | month | quarter | year',
        default: 'date'
    },
    {
        name: 'placeholder',
        desc: '输入框提示文字',
        type: 'string | [string, string]'
    },
    {
        name: 'popupStyle',
        desc: '额外的弹出层样式',
        type: 'CSSProperties'
    },
    {
        name: 'renderExtraFooter',
        desc: '在面板中添加额外的页脚',
        type: '(mode) => React.ReactNode'
    },
    {
        name: 'size',
        desc: '输入框大小,目前无效',
        type: 'small| medium | large'
    },
    {
        name: 'style',
        desc: '自定义输入框样式',
        type: 'CSSProperties'
    },
    {
        name: 'suffixIcon',
        desc: '自定义的选择框后缀图标',
        type: 'ReactNode'
    },
    {
        name: 'onOpenChange',
        desc: '弹出日历和关闭日历的回调',
        type: '(open) => void'
    },
    {
        name: 'onPanelChange',
        desc: '日历面板切换的回调',
        type: '(value, mode) => void'
    }
];

export const datePickerApiData: RowsData = [
    {
        name: 'defaultPickerValue',
        desc: '默认面板日期',
        type: 'dayjs'
    },
    {
        name: 'defaultValue',
        desc: '默认日期，如果开始时间或结束时间为 null 或者 undefined，日期范围将是一个开区间',
        type: 'dayjs'
    },
    {
        name: 'disabledTime',
        desc: '不可选择的时间',
        type: 'function(date)'
    },
    {
        name: 'format',
        desc: '设置日期格式，为数组时支持多格式匹配，展示以第一个为准。配置参考 dayjs.js',
        type: `string | (value: dayjs) => string | (string | (value: dayjs) => string)[]`,
        default: 'YYYY-MM-DD'
    },
    {
        name: 'showNow',
        desc: '当设定了 showTime 的时候，面板是否显示“此刻”按钮',
        type: 'boolean'
    },
    {
        name: 'showTime.defaultValue',
        desc: '设置用户选择日期时默认的时分秒',
        type: 'dayjs',
        default: 'dayjs()'
    },
    {
        name: 'showToday',
        desc: '是否展示“今天”按钮',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'value',
        desc: '日期',
        type: 'dayjs'
    },
    {
        name: 'onChange',
        desc: '时间发生变化的回调',
        type: 'function(date: dayjs, dateString: string)',
    },
    {
        name: 'onOk',
        desc: '点击确定按钮的回调',
        type: 'function()'
    }
];
export const rangePickerApiData: RowsData = [
    {
        name: 'allowEmpty',
        desc: '允许起始项部分为空',
        type: '[boolean, boolean]',
        default: '[false, false]'
    },
    {
        name: 'dateRender',
        desc: '自定义日期单元格的内容',
        type: '(currentDate: dayjs, today: dayjs, info: { range: start | end }) => React.ReactNode'
    },
    {
        name: 'defaultPickerValue',
        desc: '默认面板日期',
        type: 'dayjs[]'
    },
    {
        name: 'defaultValue',
        desc: '默认日期',
        type: 'dayjs[]'
    },
    {
        name: 'disabled',
        desc: '禁用起始项',
        type: '[boolean, boolean]'
    },
    {
        name: 'disabledTime',
        desc: '不可选择的时间',
        type: 'function(date: dayjs, partial: start | end)'
    },
    {
        name: 'format',
        desc: '展示的日期格式',
        type: 'string',
        default: 'YYYY-MM-DD HH:mm:ss'
    },
    {
        name: 'shortcutsPlacement',
        desc: '快捷选择位置',
        type: `'left' | 'right' | 'bottom'`,
        default: 'right'
    },
    {
        name: 'shortcuts',
        desc: '预设时间范围快捷选择',
        type: `{
            text: string;
            value: Dayjs[] | (() => Dayjs[]);
        }[]`
    },
    {
        name: 'ranges',
        desc: '预设时间范围快捷选择',
        type: '{ [range: string]: dayjs[] } | { [range: string]: () => dayjs[] }'
    },
    {
        name: 'separator',
        desc: '设置分隔符',
        type: 'ReactNode'
    },
    {
        name: 'showTime.defaultValue',
        desc: '设置用户选择日期时默认的时分秒',
        type: 'dayjs[]',
        default: '[dayjs(), dayjs()]'
    },
    {
        name: 'value',
        desc: '日期',
        type: 'dayjs[]'
    },
    {
        name: 'onCalendarChange',
        desc: '待选日期发生变化的回调',
        type: 'function(dates: [dayjs, dayjs], dateStrings: [string, string], info: { range:start|end })',
    },
    {
        name: 'onChange',
        desc: '日期范围发生变化的回调',
        type: 'function(dates: [dayjs, dayjs], dateStrings: [string, string])',
    }
];

export default apiData;
