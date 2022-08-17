/**
 * @author jill
 * @date 2022/3/11 下午4:32
 * @description progress api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: '自定义样式名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'type',
        desc: '滚动条类型',
        type: '"line" | "circle" | "dashboard"',
        default: 'line'
    },
    {
        name: 'status',
        desc: '滚动条状态',
        type:'"success" | "exception" | "normal" | "active"',
        default: 'normal'
    },
    {
        name: 'showInfo',
        desc: '是否显示描述信息',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'format',
        desc: '格式化描述信息',
        type: '(percent: number) => string',
    },
    {
        name: 'success',
        desc: `成功进度条的配置`,
        type: '{\n' +
            '    /** 进度条值 **/\n' +
            '    percent: number,\n' +
            '    /** 进度条颜色 **/\n' +
            '    strokeColor: string\n' +
            '}',
    },
    {
        name: 'percent',
        desc: '进度条值',
        type: `number | number[]`
    },
    {
        name: 'steps',
        desc: '进度条总共步数',
        type: `number`
    },
    {
        name: 'width',
        desc: '进度条宽度(type=circle | dashboard)',
        type: 'number',
        default: '132'
    },
    {
        name: 'strokeWidth',
        desc: '进度条线的宽度，单位 px',
        type: `number`
    },
    {
        name: 'strokeLinecap',
        desc: '进度条的样式',
        type: `"butt" | "square" | "round"`
    },
    {
        name: 'strokeColor',
        desc: '进度条的色彩',
        type: `string | ProgressGradient`
    },
    {
        name: 'trailColor',
        desc: '未完成的分段的颜色',
        type: `string`
    },
    {
        name: 'gapDegree',
        desc: '仪表盘进度条缺口角度，可取值 0 ~ 295',
        type: `number`
    },
    {
        name: 'gapPosition',
        desc: '仪表盘进度条缺口位置',
        type: `"top" | "bottom" | "left" | "right"`
    },
    {
        name: 'direction',
        desc: '渐变颜色的方向',
        type: `"ltr" | "rtl" | undefined`
    },
];
export default apiData;
