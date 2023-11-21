/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description tabs api
 */
import { RowsData } from '../../components/apiTable';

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
        type: `TabProps[]`
    },
    {
        name: 'value',
        desc: '当前选中的标签页',
        type: 'any'
    },
    {
        name: 'mode',
        desc: '标签模式',
        type: 'line | track | card-container',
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
        name: 'radio',
        desc: '是否开启单选',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'radioValue',
        desc: '单选值',
        type: 'any'
    },
    {
        name: 'defaultRadioValue',
        desc: '默认单选值',
        type: 'any'
    },
    {
        name: 'navWithPadding',
        desc: '线性选项卡导航栏主轴是否具有间距，开启为20px间距，关闭为0间距',
        type: 'boolean',
        default: 'true'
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
    },
    {
        name: 'onRadioChange',
        desc: `单选值切换的回调，radio 为 true 时有效`,
        type: '(radioValue: any) => void'
    }
];

export const tabPaneApi: RowsData = [
    {
        name: 'key',
        desc: `唯一key`,
        type: 'string'
    },
    {
        name: 'tab',
        desc: `选项卡标题`,
        type: 'ReactNode'
    },
    {
        name: 'disabled',
        desc: `禁用某一项`,
        type: 'boolean',
        default: 'false'
    }
];

export const tabPropsApi: RowsData = [
    {
        name: 'label',
        desc: '选项卡标题',
        type: 'ReactNode'
    },
    {
        name: 'content',
        desc: '选项卡内容',
        type: 'ReactNode'
    },
    {
        name: 'value',
        desc: '选项卡唯一key',
        type: 'any'
    },
    {
        name: 'disabled',
        desc: `禁用某一项`,
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'closable',
        desc: `选项卡是否可关闭`,
        type: 'boolean'
    },
    {
        name: 'showHelp',
        desc: `显示帮助提示`,
        type: 'boolean'
    },
    {
        name: 'helpProps',
        desc: `帮助提示属性，参考帮助提示组件`,
        type: 'HelpProps'
    }
];

export default apiData;
