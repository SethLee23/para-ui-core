/**
 * @author Hanz
 * @date 2022/2/10 下午1:39
 * @description slider api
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
        name: 'value',
        desc: '设置当前取值。当 range 为 false 时，使用 number，否则用 [number, number]',
        type: 'number | [number, number]'
    },
    {
        name: 'defaultValue',
        desc: '设置初始取值。当 range 为 false 时，使用 number，否则用 [number, number]',
        type: 'number | [number, number]',
        default: '0 | [0, 0]'
    },
    {
        name: 'disabled',
        desc: '值为 true 时，滑块为禁用状态',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'dots',
        desc: '是否只能拖拽到刻度上',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'getTooltipPopupContainer',
        desc: 'Tooltip 渲染父节点，默认渲染到 body 上',
        type: '(triggerNode) => HTMLElement',
        default: '() => document.body'
    },
    {
        name: 'included',
        desc: 'marks 不为空对象时有效，值为 true 时表示值为包含关系，false 表示并列',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'marks',
        desc: '刻度标记，key 的类型必须为 number 且取值在闭区间 [min, max] 内，每个标签可以单独设置样式',
        type: 'object',
        default: 'false'
    },
    {
        name: 'toolTipTitle',
        desc: `Button 禁用时提示文字 disabled 为true有效; Button.IconButton提示文字`,
        type: '{ number: ReactNode } or { number: { style: CSSProperties, label: ReactNode } }',
    },
    {
        name: 'max',
        desc: '最大值',
        type: `number`,
        default: '100'
    },
    {
        name: 'min',
        desc: '最大值',
        type: `number`,
        default: '100'
    },
    {
        name: 'max',
        desc: '最小值',
        type: `number`,
        default: '0'
    },
    {
        name: 'range',
        desc: '双滑块模式',
        type: `boolean | {draggableTrack?: boolean;}`,
        default: 'false'
    },
    {
        name: 'reverse',
        desc: '反向坐标轴',
        type: `boolean`,
        default: 'false'
    },
    {
        name: 'step',
        desc: '步长，取值必须大于 0，并且可被 (max - min) 整除。当 marks 不为空对象时，可以设置 step 为 null，此时 Slider 的可选值仅有 marks 标出来的部分',
        type: `number | null`,
        default: '1'
    },
    {
        name: 'tipFormatter',
        desc: 'Slider 会把当前值传给 tipFormatter，并在 Tooltip 中显示 tipFormatter 的返回值，若为 null，则隐藏 Tooltip',
        type: `value => ReactNode | null`,
        default: '1'
    },
    {
        name: 'tooltipPlacement',
        desc: '设置 Tooltip 展示位置,可选 top left right bottom topLeft topRight bottomLeft bottomRight leftTop leftBottom rightTop rightBottom',
        type: `string`,
        default: 'top'
    },
    {
        name: 'tooltipVisible',
        desc: '值为 true 时，Tooltip 将会始终显示；否则始终不显示，哪怕在拖拽及移入时',
        type: 'boolean',
    },
    {
        name: 'vertical',
        desc: '值为 true 时，Slider 为垂直方向',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'onAfterChange',
        desc: '与 onmouseup 触发时机一致，把当前值作为参数传入',
        type: '(value) => void'
    },
    {
        name: 'onChange',
        desc: '当 Slider 的值发生改变时，会触发 onChange 事件，并把改变后的值作为参数传入',
        type: '(value) => void'
    },
    {
        name: 'prefix',
        desc: '前缀元素，位于滑块前',
        type: 'ReactNode'
    },
    {
        name: 'suffix',
        desc: '后缀元素，位于滑块后',
        type: 'ReactNode'
    }
];
export default apiData;
