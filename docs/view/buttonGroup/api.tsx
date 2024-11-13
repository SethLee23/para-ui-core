/**
 * @author Hanz
 * @date 2022/2/15 下午2:02
 * @description buttonGroup api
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
        name: 'mode',
        desc: '按钮组模式',
        type: 'icon | iconSplit | text',
        default: 'icon'
    },
    {
        name: 'layout',
        desc: '布局',
        type: 'horizontal | vertical',
        default: 'horizontal'
    },
    {
        name: 'data',
        desc: '按钮组数据',
        type: `ButtonItem[]，interface ButtonItem extends ButtonProps {
            /** 图标*/
            icon?: ReactNode;
            /** 文本*/
            text?: ReactNode;
        
            [key: string]: any;
        }`
    },
    {
        name: 'showIcon',
        desc: '显示icon，仅在text模式下生效',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'showToolTip',
        desc: '是否显示文字提示',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabled',
        desc: '不可用状态',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'onClick',
        desc: '点击时回调',
        type: '(item: ButtonItem, event?: React.MouseEvent) => void'
    }
];
export default apiData;
