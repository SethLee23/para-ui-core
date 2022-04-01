/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description tabs api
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
        name: 'data',
        desc: '标签数据源',
        type: `Array<TabProps>, 
            interface TabProps {
            /** 标签*/
            label?: ReactNode;
            /** 选中value*/
            value?: any;
            /** 禁用*/
            disabled?: boolean;
            /** cls*/
            className?: string;
            /** 可关闭标签*/
            closable?: boolean;
            /** 鼠标悬浮显示关闭图标 */
            interactive?: boolean;
        }`
    },
    {
        name: 'value',
        desc: '当前选中的标签页',
        type: 'any'
    },
    {
        name: 'mode',
        desc: '标签模式',
        type: 'line | card | track',
        default: 'line'
    },
    {
        name: 'editable',
        desc: '可关闭的标签',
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
        name: 'centered',
        desc: '标签居中展示',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'variant',
        desc: '标签的行为',
        type: 'standard | scrollable',
        default: 'default'
    },
    {
        name: 'showAdd',
        desc: '显示新增按钮',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'showPopConfirm',
        desc: '显示 popconfirm，editable 为true 有效',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'popConfirmProps',
        desc: 'popConfirm 属性',
        type: 'PopConfirmProps'
    },
    {
        name: 'onChange',
        desc: '切换标签页的回调',
        type: '(value: any, tabData?: TabProps, event?: React.ChangeEvent) => void'
    },
    {
        name: 'onEdit',
        desc: `关闭标签页的回调`,
        type: '(tabData: TabProps, event?: React.MouseEvent) => void'
    },
    {
        name: 'onAdd',
        desc: `新增按钮回调，showAdd 为 true 时有效`,
        type: '(event?: React.MouseEvent) => void'
    }
];
export default apiData;
