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
                /** tab text */
                label?: ReactNode;
                /** tab panel */
                content?: ReactNode;
                /** tab key */
                value?: any;
                /** 禁用 */
                disabled?: boolean;
                /** 可关闭标签 */
                closable?: boolean;
                /** 显示帮助提示 Help */
                showHelp?: boolean;
                /** help props */
                helpProps?: HelpProps;
            
                [name: string]: any;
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
        name: 'tabPosition',
        desc: '页签位置',
        type: 'top | right | bottom | left',
        default: 'top'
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
