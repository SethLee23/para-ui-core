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
        name: 'value',
        desc: '值',
        type: 'CycleSelectorValueProps'
    },
    {
        name: 'timeType',
        desc: '时间格式 YYYY-MM-DD HH:mm:ss |  YYYY-MM-DD[T]HH:mm:ss[Z] | 时间戳',
        type: 'undefined | zone | stamp',
        default: 'undefined'
    },
    {
        name: 'tipRender',
        desc: '提示文本自定义渲染',
        type: '() => React.ReactNode'
    },
    {
        name: 'cRef',
        desc: '获取组件内部方法',
        type: 'React.MutableRefObject<CycleSelectorRefProps>'
    },
    {
        name: 'disabled',
        desc: '禁用',
        type: 'boolean'
    },
    {
        name: 'disabledDate',
        desc: '禁用日期',
        type: '(date: Dayjs) => boolean'
    },
    {
        name: 'disabledTime',
        desc: '禁用时间',
        type: 'DisabledTime<Dayjs>'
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
        name: 'showPopover',
        desc: '显示弹窗',
        type: 'boolean'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: CycleSelectorValueProps) => void'
    },
];
export default apiData;
