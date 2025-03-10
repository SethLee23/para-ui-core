/**
 * @author xh
 * @date 2022/9/13 3:05 PM
 * @description api
 */
import { RowsData } from '../../components/apiTable';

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
        name: 'toolbarStyle',
        desc: '工具栏样式',
        type: 'CSSProperties',
        default: "{ borderBottom: '1px solid #ccc' }"
    },
    {
        name: 'editorStyle',
        desc: '编辑器样式',
        type: 'CSSProperties',
        default: "{ height: '300px', overflowY: 'hidden' }"
    },
    {
        name: 'max',
        desc: '富文本的最大长度',
        type: 'number'
    },
    {
        name: 'label',
        desc: '标题',
        type: 'string'
    },
    {
        name: 'labelSign',
        desc: '标题提示',
        type: 'ReactNode',
        default: 'false'
    },
    {
        name: 'labelTooltip',
        desc: '帮组提示信息',
        type: 'LabelTooltipProps',
    },
    {
        name: 'placeholder',
        desc: '编辑器提示语',
        type: 'string',
        default: '请输入内容'
    },
    {
        name: 'autoFocus',
        desc: '编辑器是否默认聚焦',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'readOnly',
        desc: '编辑器是否只读',
        type: 'boolean',
        default: "false"
    },
    {
        name: 'disabled',
        desc: '禁用编辑器，设置为只读',
        type: 'boolean',
        default: "false"
    },
    {
        name: 'required',
        desc: '是否必填',
        type: 'boolean',
        default: "false"
    },
    {
        name: 'defaultValue',
        desc: '默认值 不受控',
        type: 'string',
    },
    {
        name: 'value',
        desc: '默认值 受控',
        type: 'string',
    },
    {
        name: 'toolbarKeys',
        desc: '工具栏菜单配置',
        type: 'Array<string | IMenuGroup>',
    },
    {
        name: 'excludeKeys',
        desc: '工具栏不需要的配置',
        type: '具体请看https://www.wangeditor.com/v5/toolbar-config.html#excludekeys',
    },
    {
        name: 'insertKeys',
        desc: '工具栏插入新菜单',
        type: '具体请看https://www.wangeditor.com/v5/toolbar-config.html#insertkeys',
    },
    {
        name: 'getContent',
        desc: '非受控组件暴露给外部的方法，获取编辑器值（html）',
        type: '() => string | undefined'
    },
    {
        name: 'getText',
        desc: '非受控组件暴露给外部的方法，获取编辑器值（text）',
        type: '() => string | undefined',
    },
    {
        name: 'clearEditor',
        desc: '非受控组件暴露给外部的方法，清空编辑器',
        type: '() => string | undefined',
    },
    {
        name: 'setContent',
        desc: '非受控组件暴露给外部的方法，设置组件的值',
        type: '() => string | undefined',
    },
    {
        name: 'getEditor',
        desc: '非受控组件暴露给外部的方法，获取编辑器实例',
        type: '() => string | undefined',
    },
    {
        name: 'uploadImage',
        desc: '上传图片配置',
        type: 'UpLoadImgConfig',
    },
    {
        name: 'uploadVideo',
        desc: '上传视频配置',
        type: 'UpLoadVideoConfig',
    },
    {
        name: 'in18',
        desc: '国际化',
        type: 'en|zh-CN',
    },
    {
        name: 'onChange',
        desc: '编辑器内容改变事件',
        type: '(value: string, text: string) => void;',
    },
    {
        name: 'onBlur',
        desc: '编辑器失去焦点',
        type: '(editor: IDomEditor) => void',
    },
    {
        name: 'onFocus',
        desc: '编辑器聚焦',
        type: '(editor: IDomEditor) => void',
    },
    {
        name: 'onDestroyed',
        desc: '编辑器销毁钩子',
        type: '(editor: IDomEditor) => void',
    },
];
export default apiData;
