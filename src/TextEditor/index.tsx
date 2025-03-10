/**
 * @author xh
 * @date 2022/09/06 11:26
 * @description 基于wangEditor的富文本编辑器
 */
import React, { useState, useEffect, forwardRef, useImperativeHandle, ReactNode, useMemo, useCallback, useRef } from 'react';
import Label, { LabelTooltipProps } from '../Label';
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import { IDomEditor, IEditorConfig, IToolbarConfig, i18nChangeLanguage } from '@wangeditor/editor';
import HelperText, { HelperTextDetailProps } from '../HelperText';
import { $prefixCls } from '../GlobalContext/constant';
import { TOOL_BAR_CONFIG } from './common';
import { UUID } from '@paraview/lib';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import './index.scss';
import '@wangeditor/editor/dist/css/style.css';

type InsertFnType = (url: string, alt: string, href: string) => void;

export interface IMenuGroup {
    key: string;
    title: string;
    iconSvg?: string;
    menuKeys: string[];
}

export interface UpLoadImgConfig {
    /** form-data fieldName ，默认值 'wangeditor-uploaded-image' */
    fieldName: string;
    /** 单个文件的最大体积限制，默认为 2M */
    /** 1 * 1024 * 1024（1M） */
    maxFileSize: number;
    /** 最多可上传几个文件，默认为 100） */
    maxNumberOfFiles: number;
    /** 选择文件时的类型限制，默认为 ['image/*'] 。如不想限制，则设置为 [] */
    allowedFileTypes: string[];
    /** 自定义上传参数，例如传递验证的 token 等。参数会被添加到 formData 中，一起上传到服务端。*/
    meta: object;
    /** 将 meta 拼接到 url 参数中，默认 false */
    metaWithUrl: boolean;
    /** 自定义增加 http  header */
    headers: object;
    /** 跨域是否传递 cookie ，默认为 false */
    withCredentials: boolean;
    /** 超时时间，默认为 10 秒 */
    /** 5 * 1000(5秒) */
    timeout: number;
    /** 小于该值就插入 base64 格式（而不上传），默认为 0 */
    /** 5 * 1024(5kb) */
    base64LimitSize: number;
    /** 单个文件上传成功之后 */
    onSuccess: (file: File, res: any) => void;
    /** 单个文件上传失败 */
    onFailed: (file: File, res: any) => void;
    /** 上传进度回调 */
    onProgress: (progress: number) => void;
    /** 上传之前触发 */
    onBeforeUpload: (file: File) => any;
    /** 上传错误，或者触发 timeout 超时 */
    onError: (file: File, err: any, res: any) => void;
    /** 用户自定义图片上传 */
    customUpload: (file: File, insertFn: InsertFnType) => void;
    /** 用户自定义图片插入 */
    customInsert: (res: any, insertFn: InsertFnType) => void;
}

export type UpLoadVideoConfig = Omit<UpLoadImgConfig, 'base64LimitSize'>;

export interface TextEditorProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** toolbarStyle */
    toolbarStyle?: React.CSSProperties;
    /** editorStyle */
    editorStyle?: React.CSSProperties;
    /** 富文本的最大长度 */
    max?: number;
    /** 标题 */
    label?: ReactNode;
    /** 标题提示 */
    labelSign?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 提示语 */
    placeholder?: string;
    /** 编辑器是否默认聚焦 */
    autoFocus?: boolean;
    /** 只读 */
    readOnly?: boolean;
    /** 是否必填 */
    required?: boolean;
    /** 默认值 不受控 */
    defaultValue?: string;
    /** 默认值 受控 */
    value?: string;
    /** 工具栏菜单配置*/
    toolbarKeys?: Array<string | IMenuGroup>;
    /** 工具栏不需要的配置 */
    excludeKeys?: string[];
    /** 工具栏插入新菜单 */
    insertKeys?: {
        index: number;
        keys: string | Array<string | IMenuGroup>;
    };
    /** 文件上传的服务地址 */
    server: string;
    /** 上传图片配置 */
    uploadImage?: Partial<UpLoadImgConfig>;
    /** 上传视频配置 */
    uploadVideo?: Partial<UpLoadVideoConfig>;
    /** 国际化 */
    in18?: 'en' | 'zh-CN';
    /** 改变事件 */
    onChange?: (value: string, text: string) => void;
    /** 失去焦点 */
    onBlur?: (editor: IDomEditor) => void;
    /** 得到焦点 */
    onFocus?: (editor: IDomEditor) => void;
    /** 编辑器销毁钩子 */
    onDestroyed?: (editor: IDomEditor) => void;
    /** 是否禁用 */
    disabled?: boolean;
}

export interface TextEditorRef {
    /** 获取html内容 */
    getContent: () => string | undefined;
    /** 获取纯文本内容 */
    getText: () => string | undefined;
    /** 清空编辑器 */
    clearEditor: () => void;
    /** 设置content */
    setContent: (content: string) => void;
    /** 获取编辑器实例 */
    getEditor: () => IDomEditor | null;
}

const TextEditor = forwardRef<TextEditorRef, TextEditorProps>((props, ref) => {
    const intl = useFormatMessage('TextEditor', localeJson);
    const {
        style,
        toolbarStyle = {},
        editorStyle = { height: '300px', overflowY: 'hidden' },
        hideErrorDom,
        className,
        error,
        server,
        helperText,
        required,
        labelSign,
        label,
        labelTooltip,
        placeholder = intl({ id: 'pleaseEnter' }),
        onChange,
        onFocus,
        onBlur,
        onDestroyed,
        readOnly = false,
        autoFocus = false,
        max,
        in18,
        defaultValue,
        value,
        excludeKeys,
        insertKeys,
        toolbarKeys = TOOL_BAR_CONFIG,
        uploadImage = {
            base64LimitSize: 5 * 1024 * 1024, // 5M,
            timeout: 15 * 1000
        },
        uploadVideo = {
            timeout: 15 * 1000
        },
        disabled
    } = props;
    const valueRef = useRef<string>('');

    // editor 实例
    const [editor, setEditor] = useState<IDomEditor | null>(null);

    // 编辑器内容
    const [valueCom, setValueCom] = useState<string | undefined>(''); // 组件值

    // 强制更新ToolBar变量
    const [toolBarKey, setToolBarKey] = useState<string>(UUID);

    // 是否是预览模式
    const [isPreview, setIsPreview] = useState<boolean>(false);

    useEffect(() => {
        setIsPreview(toolbarKeys.length < 1);
    }, [toolbarKeys]);

    /** 聚焦 */
    const onFocusCom = (editor: IDomEditor) => {
        onFocus && onFocus(editor);
    };

    /** 失去焦点 */
    const onBlurCom = (editor: IDomEditor) => {
        onBlur && onBlur(editor);
    };

    /** 销毁钩子 */
    const onDestroyedCom = (editor: IDomEditor) => {
        onDestroyed && onDestroyed(editor);
    };

    /** 改变事件 */
    const onChangeCom = (editor: IDomEditor) => {
        if (props.value === undefined) setValueCom(editor.getHtml());
        if (valueRef.current === editor.getHtml()) return;
        valueRef.current = editor.getHtml();
        onChange && onChange(editor.getHtml(), editor.getText());
    };

    // 工具栏配置
    const toolbarConfig: Partial<IToolbarConfig> = {
        excludeKeys,
        toolbarKeys,
        insertKeys
    };

    // 编辑器配置
    const editorConfig: Partial<IEditorConfig> = {
        placeholder: placeholder,
        onFocus: onFocusCom,
        onBlur: onBlurCom,
        onDestroyed: onDestroyedCom,
        readOnly: readOnly,
        autoFocus,
        maxLength: max,
        MENU_CONF: {
            uploadImage: {
                ...uploadImage,
                server
            },
            uploadVideo: {
                ...uploadVideo,
                server
            }
        }
    };

    // 国际化
    useEffect(() => {
        if (in18) {
            i18nChangeLanguage(in18);
        }
        setToolBarKey(Math.random().toString(36).slice(-8));
    }, [in18]);

    // 非受控组件赋值
    useEffect(() => {
        if (defaultValue !== undefined) {
            setValueCom(defaultValue);
        }
    }, []);

    // 受控组件监听value变化赋值
    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
        valueRef.current = value || '';
    }, [value]);

    useEffect(() => {
        if (disabled) {
            editor?.disable();
        } else {
            editor?.enable();
        }
    }, [disabled])
    

    // 获取html格式的内容
    const getContent = () => {
        if (!editor) return;
        return editor.getHtml();
    };

    // 获取纯文本
    const getText = () => {
        if (!editor) return;
        return editor.getText();
    };

    // 清空编辑器
    const clearEditor = () => {
        if (!editor) return;
        editor.clear();
    };

    //设置值
    const setContent = (content: string) => {
        if (!editor) return;
        editor.setHtml(content);
        // 重新聚焦放到下一次事件队列，否则会有bug
        setTimeout(() => {
            editor.focus(true);
        });
    };

    // 获取富文本实例
    const getEditor = () => {
        return editor;
    };

    // 销毁 editor
    useEffect(() => {
        return () => {
            if (editor == null) return;
            editor.destroy();
            setEditor(null);
        };
    }, [editor]);

    useImperativeHandle(ref, () => ({
        getContent,
        getText,
        clearEditor,
        setContent,
        getEditor
    }));

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = `${$prefixCls}-text-editor`;
        if (className) str += ` ${className}`;
        if (error) str += ` is-error`;
        return str;
    };

    /** 标题 */
    const labelMemo = useMemo(() => {
        const handLabelClass = () => {
            let str = 'text-editor-label';
            if (labelTooltip && labelTooltip.className) {
                str += ` ${labelTooltip.className}`;
            }
            return str;
        };
        return label ? (
            <Label
                label={label}
                required={required}
                labelSign={labelSign}
                {...labelTooltip}
                className={handLabelClass()}
            />
        ) : null;
    }, [label, labelSign, required, labelTooltip]);

    const unmounted = useRef(false);
    const onCreated = useCallback((editor: any) => {
        if (unmounted.current) return;
        setEditor(editor);
    }, []);
    useEffect(() => () => {
        unmounted.current = true;
    },[]);

    return (
        <div
            className={handClass()}
            style={style}
        >
            {labelMemo}
            <div className={`text-editor-content ${isPreview ? 'preview-mode' : ''}`}>
                {
                    <Toolbar
                        editor={editor}
                        defaultConfig={toolbarConfig}
                        mode="default"
                        key={toolBarKey}
                        style={toolbarStyle}
                    />
                }
                {
                    <Editor
                        defaultConfig={editorConfig}
                        value={valueCom}
                        onCreated={onCreated}
                        onChange={onChangeCom}
                        mode="default"
                        style={editorStyle}
                    />
                }
            </div>
            {/* 错误提示 */}
            <HelperText
                className="text-editor-error-text"
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
});

export default TextEditor;
