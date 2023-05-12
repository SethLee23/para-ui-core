/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';
import {ReactNode} from "react";

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'type',
        desc: '类型',
        type: 'input | text',
        default: 'text'
    },
    {
        name: 'textFieldProps',
        desc: '输入框Props',
        type: 'Omit<TextFieldProps, \'label\'>'
    },
    {
        name: 'label',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'value',
        desc: '显示值 输入框类型的，必须传string类型',
        type: 'ReactNode'
    },
    {
        name: 'copyValue',
        desc: '复制值',
        type: 'string'
    },
    {
        name: 'copyIcon',
        desc: '复制图标',
        type: 'ReactNode'
    },
    {
        name: 'timeout',
        desc: '延时',
        type: 'number',
        default: '300'
    },
    {
        name: 'onCopy',
        desc: '复制事件',
        type: '() => (Promise<string | void> | string | void)'
    }
];
export default apiData;
