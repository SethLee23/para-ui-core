/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'size',
        desc: '控件大小',
        type: 'small | medium | large',
        default: 'large'
    },
    {
        name: 'placeholder',
        desc: '提示语',
        type: 'ReactNode'
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'string'
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'string'
    },
    {
        name: 'showBtn',
        desc: '是否显示按钮',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'btnType',
        desc: '按钮位置 分离/内置',
        type: 'outside | inside',
        default: 'outside'
    },
    {
        name: 'btnText',
        desc: '按钮文本',
        type: 'ReactNode'
    },
    {
        name: 'btnText',
        desc: '按钮文本',
        type: 'ReactNode'
    },
    {
        name: 'rightIcon',
        desc: '输入框右侧图标',
        type: 'ReactNode'
    },
    {
        name: 'rightIconExist',
        desc: '一直存在右侧图标',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'showRightIcon',
        desc: '是否显示输入框右侧图标',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'allowClear',
        desc: '是否显示清空按钮',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: string, event: React.ChangeEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onBlur',
        desc: '失去焦点',
        type: '(event: React.FocusEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onFocus',
        desc: '得到焦点',
        type: '(event: React.FocusEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onKeydown',
        desc: '键盘按下',
        type: '(event: React.KeyboardEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onKeyUp',
        desc: '键盘抬起',
        type: '(event: React.KeyboardEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onClickBtn',
        desc: '点击按钮',
        type: '(val: string) => void'
    },
    {
        name: 'onClickRightIcon',
        desc: '点击输入框右侧按钮',
        type: '(val: string) => void'
    },
    {
        name: 'onEnter',
        desc: '回车事件',
        type: '(event: React.KeyboardEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onClear',
        desc: '点击清空内容回调',
        type: '() => void'
    }
];

export default apiData;
