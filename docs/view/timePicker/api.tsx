/**
 * @author Hanz
 * @date 2022/2/16 下午5:58
 * @description timePicker api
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
        desc: '是否展示清除按钮',
        type: 'boolean',
        default: 'false'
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
        name: 'defaultValue',
        desc: '默认时间',
        type: 'dayjs'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabledHours',
        desc: '禁止选择部分小时选项',
        type: 'function()'
    },
    {
        name: 'disabledMinutes',
        desc: '禁止选择部分分钟选项',
        type: 'function(selectedHour)'
    },
    {
        name: 'disabledSeconds',
        desc: '禁止选择部分秒选项',
        type: 'function(selectedHour, selectedMinute)'
    },
    {
        name: 'format',
        desc: '展示的时间格式',
        type: 'string',
        default: 'HH:mm:ss'
    },
    {
        name: 'getPopupContainer',
        desc: `浮层到渲染父节点`,
        type: 'function(triggerNode)',
        default: '() => triggerNode.parentElement'
    },
    {
        name: 'hideDisabledOptions',
        desc: '隐藏禁止选择的选项',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'hourStep',
        desc: '小时选项间隔',
        type: 'number',
        default: '1'
    },
    {
        name: 'inputReadOnly',
        desc: '设置输入框为只读',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'minuteStep',
        desc: '分钟选项间隔',
        type: 'number',
        default: '1'
    },
    {
        name: 'open',
        desc: '面板是否打开',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'placeholder',
        desc: '输入框提示文字',
        type: 'string | [string, string]',
        default: '请选择时间'
    },
    {
        name: 'popupClassName',
        desc: '弹出层类名',
        type: 'string'
    },
    {
        name: 'popupStyle',
        desc: '额外的弹出层样式',
        type: 'CSSProperties'
    },
    {
        name: 'renderExtraFooter',
        desc: '在面板中添加额外的页脚',
        type: '() => ReactNode'
    },
    {
        name: 'secondStep',
        desc: '秒选项间隔',
        type: 'number',
        default: '1'
    },
    {
        name: 'showNow',
        desc: '面板是否显示“此刻”按钮',
        type: 'boolean'
    },
    {
        name: 'suffixIcon',
        desc: '自定义的选择框后缀图标',
        type: 'ReactNode'
    },
    {
        name: 'use12Hours',
        desc: '使用 12 小时制，为 true 时 format 默认为 h:mm:ss a',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'value',
        desc: '当前时间',
        type: 'dayjs'
    },
    {
        name: 'onChange',
        desc: '时间发生变化的回调',
        type: 'function(time: dayjs, timeString: string): void'
    },
    {
        name: 'onOpenChange',
        desc: '面板打开/关闭时的回调',
        type: '(open: boolean) => void'
    }
];

export const rangePickerExtraApi: RowsData = [
    {
        name: 'order',
        desc: '始末时间是否自动排序',
        type: 'boolean',
        default: 'true'
    }
];

export default apiData;
