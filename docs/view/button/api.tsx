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
    }
];
export default apiData;
