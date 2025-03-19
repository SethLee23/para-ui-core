/**
 * @author Hanz
 * @date 2022/1/24 下午4:32
 * @description button api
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
        name: 'variant',
        desc: '按钮类型',
        type: 'contained | outlined | text',
        default: 'contained'
    },
    {
        name: 'size',
        desc: '按钮大小',
        type: 'small | medium | large',
        default: 'large'
    },
    {
        name: 'startIcon',
        desc: '按钮文字前图标',
        type: 'ReactNode'
    },
    {
        name: 'loading',
        desc: '按钮载入状态',
        type: 'boolean | { delay: number }',
        default: 'false'
    },
    {
        name: 'disabled',
        desc: '按钮失效状态',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'danger',
        desc: '危险按钮',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'toolTipTitle',
        desc: `Button 禁用时提示文字 disabled 为true有效; Button.IconButton提示文字`,
        type: 'ReactNode',
    },
    {
        name: 'TooltipProps',
        desc: '文字提示属性,参考tooltip',
        type: `TooltipProps`
    },
    {
        name: 'disabledTooltip',
        desc: '禁用提示',
        type: `TooltipProps`
    }
];

export const splitApiData: RowsData = [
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
        name: 'popperClassName',
        desc: 'popperClassName',
        type: 'string',
    },
    {
        name: 'popperStyle',
        desc: 'popperStyle',
        type: 'React.CSSProperties',
    },
    {
        name: 'buttonText',
        desc: '分体式按钮文本',
        type: 'ReactNode'
    },
    {
        name: 'iconButton',
        desc: '图标按钮',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'options',
        desc: '按钮选项数组',
        type: 'Option[] | GroupOption[]',
    },
    {
        name: 'disabled',
        desc: '禁用按钮组',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'placement',
        desc: '浮层位置',
        type: `'bottomRight'
              | 'bottomLeft'
              | 'bottom'
              | 'topRight'
              | 'topLeft'
              | 'top'`,
        default: 'bottomRight'
    },
    {
        name: 'variant',
        desc: '按钮类型',
        type: 'contained | outlined | text',
        default: 'outlined'
    },
    {
        name: 'startIcon',
        desc: '前置图标',
        type: 'ReactNode'
    },
    {
        name: 'hideStartIcon',
        desc: '隐藏前置图标',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'optionMaxWidth',
        desc: '选项每行的最大宽度',
        type: 'number | string',
        default: '500px'
    },
    {
        name: 'optionTipsPlacement',
        desc: '选项文字超出提示浮层位置',
        type: `'bottom-end'
              | 'bottom-start'
              | 'bottom'
              | 'left-end'
              | 'left-start'
              | 'left'
              | 'right-end'
              | 'right-start'
              | 'right'
              | 'top-end'
              | 'top-start'
              | 'top'`,
        default: 'top-start'
    },
    {
        name: 'optionRender',
        desc: `自定义选项渲染`,
        type: '(option: Option) => React.ReactNode',
    },
    {
        name: 'onClick',
        desc: '点击回调',
        type: `(option: Option, evt?: React.MouseEvent<HTMLElement>) => void;`
    }
];
export default apiData;
