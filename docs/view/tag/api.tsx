/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description tag api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'color',
        desc: '字体颜色',
        type: 'string'
    },
    {
        name: 'closable',
        desc: '可关闭',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'closeIcon',
        desc: '自定义关闭按钮',
        type: 'ReactNode'
    },
    {
        name: 'visible',
        desc: '是否显示标签',
        type: 'boolean'
    },
    {
        name: 'icon',
        desc: '设置图标',
        type: 'ReactNode'
    },
    {
        name: 'bordered',
        desc: '是否显示边框，',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'size',
        desc: '大小',
        type: 'small | large',
        default: 'small'
    },
    {
        name: 'onClose',
        desc: `关闭时回调函数`,
        type: '(event: React.MouseEvent) => void'
    },
    {
        name: 'TagGroup',
        desc: `标签组，用法见上述demo`,
        type: 'FunctionComponent'
    }
];
export default apiData;
