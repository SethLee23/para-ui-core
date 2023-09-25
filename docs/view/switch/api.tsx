/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description switch api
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
        name: 'label',
        desc: '开关标题',
        type: 'React.ReactNode',
    },
    {
        name: 'desc',
        desc: '开关描述',
        type: 'React.ReactNode',
    },
    {
        name: 'disabledTitle',
        desc: '禁用title提示文案',
        type: 'React.ReactNode'
    },
    {
        name: 'labelTooltip',
        desc: '标签帮助提示',
        type: 'LabelTooltipProps',
    },
    {
        name: 'descTooltip',
        desc: '描述帮助提示',
        type: 'LabelTooltipProps'
    },
    {
        name:'disabledTooltip',
        desc: '禁用提示',
        type: 'Omit<TooltipProps, "title" | "children">'
    },
    {
        name: 'checked',
        desc: '当前是否选中',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'checkedChildren',
        desc: '选中时的内容，【ui 赞不支持】',
        type: 'ReactNode'
    },
    {
        name: 'defaultChecked',
        desc: '初始是否选中',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'loading',
        desc: '加载中的开关',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'size',
        desc: '开关大小，',
        type: 'default | small，【small暂不支持】',
        default: 'default'
    },
    {
        name: 'labelPlacement',
        desc: '标题位置',
        type: '"top" | "bottom" | "start" | "end"',
        default: 'top'
    },
    {
        name: 'supText',
        desc: '辅助文本',
        type: 'ReactNode',
    },
    {
        name: 'unCheckedChildren',
        desc: '非选中时的内容，【ui 赞不支持】',
        type: 'ReactNode'
    },
    {
        name: 'onChange',
        desc: `变化时回调函数`,
        type: '(checked: boolean, event: Event)=>void'
    },
    {
        name: 'onClick',
        desc: '点击时回调函数',
        type: `(checked: boolean, event: Event)=>void`
    }
];
export default apiData;
