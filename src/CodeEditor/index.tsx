/**
 * @author linhd
 * @date 2024/11/15 13:59
 * @description 代码编辑器
 */
import React, {FunctionComponent, useEffect, useState, useRef, ReactNode, useMemo} from 'react';
import {Context} from '@paraview/lib';
import ReactDOM from 'react-dom';
import clsx from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import {SnackSDK, Snack} from "@para-snack/core";
import Loading from '../Loading';
import localeJson from './lang';
import './index.scss';

export type CodeEditorLanguageType =
    | 'plaintext'
    | 'html'
    | 'xml'
    | 'javascript'
    | 'css'
    | 'less'
    | 'scss'
    | 'json'
    | 'typescript'
    | 'java'
    | 'mysql'
    | 'go'
    | 'shell'
    | 'python'
    | 'c'
    | string;

export enum CompletionItemKind {
    Method = 0,
    Function = 1,
    Constructor = 2,
    Field = 3,
    Variable = 4,
    Class = 5,
    Struct = 6,
    Interface = 7,
    Module = 8,
    Property = 9,
    Event = 10,
    Operator = 11,
    Unit = 12,
    Value = 13,
    Constant = 14,
    Enum = 15,
    EnumMember = 16,
    Keyword = 17,
    Text = 18,
    Color = 19,
    File = 20,
    Reference = 21,
    Customcolor = 22,
    Folder = 23,
    TypeParameter = 24,
    User = 25,
    Issue = 26,
    Snippet = 27
}

// 代码提示
export interface SuggestionsPorps {
    /** 显示的提示内容 */
    label: string;
    /** 提示前面的图标 */
    kind?: CompletionItemKind;
    /** 选择后粘贴到编辑器中的文字 */
    insertText?: string;
    /** 提示内容后的说明 */
    detail?: string;

    [name: string]: any;
}

// 代码片段
export interface CodeSnippetProps {
    label?: string;
    insertCode?: string;
    codePos?: CodeSnippetPosProps;

    [name: string]: any;
}

export interface CodeSnippetPosProps {
    startLineNumber: number,
    startColumn: number,
    endLineNumber: number,
    endColumn: number
}

export interface CodeEditorProps {
    className?: string;
    style?: React.CSSProperties;
    /** id,用来记录是否点击过 */
    id?: string;
    /** 拖动 */
    drag?: boolean;
    /** 最小高度 200 */
    dragMin?: number;
    /** 主题 默认vs-light */
    theme?: 'vs-dark' | 'vs-light';
    /** 左上角标题 */
    title?: string;
    /** 是否监听屏幕变化,改变大小, 默认是true */
    resize?: boolean;
    /** 宽 默认100% */
    width?: string;
    /** 高 默认100% */
    height?: string;
    /** 禁用 */
    disabled?: boolean;
    /** 默认值 */
    value?: string;
    /** 禁用语言下拉框 */
    disabledSelectLanguage?: boolean;
    /** 隐藏语言下拉 */
    hideSelectLanguage?: boolean;
    /** 是否隐藏行号 */
    hideLineNumber?: boolean;
    /** 选择语言列表 */
    languageList?: { label: ReactNode; value: CodeEditorLanguageType }[];
    /** 编辑器语言 默认javascript */
    editorLanguage?: CodeEditorLanguageType;
    /** 导航右边render */
    topRightRender?: ReactNode;
    /** 是否显示格式化 默认true */
    showFormat?: boolean;
    /** 是否显示全局放大 默认true */
    showFullScreen?: boolean;
    /** 是否显示右侧解释 */
    showExpand?: boolean;
    /** 收缩宽度 默认300 */
    zoomLength?: number;
    /** 是否记录展开转态 跟id搭配使用 */
    rememberExpand?: boolean;
    /** 代码提示 */
    suggestions?: SuggestionsPorps[];
    /** 提示字符 */
    triggerCharacters?: string[];
    /** 复写编辑器属性 */
    monacoEditorProps?: Record<string, any>;
    /** 代码片段 */
    codeSnippet?: CodeSnippetProps[];
    /** 帮组 */
    help?: ReactNode;
    /** 判断搜索代码片段 */
    isSearchCode?: (item: CodeSnippetProps, val: string) => boolean;
    /** 国际化 */
    language?: {
        [name: string]: {
            [name: string]: any
        }
    }
    /** 点击代码片段 */
    onClickCodeSnippet?: (item: CodeSnippetProps) => void;
    /** change事件 */
    onChange?: (val: string) => void;
    /** 改变语言 */
    onChangeLanguage?: (val: string) => void;
    /** 编辑器加载完成 */
    onMounted?: (snackClass: CodeEditorSnackClassProps) => void;
}

export interface CodeEditorSnackClassProps extends Snack {
    /** 编辑器对象 */
    editor: any;
    /** 语言实例 补全代码 */
    monacoProviderRef: any;
    /** 设置值 */
    setValue: (val: string) => void;
    /** 设置禁用 */
    setDisabled: (bol: boolean) => void;
    /** 格式化代码 */
    formatDocument: () => void;
    /**
     * @description 代码插入 默认插入当前光标下一行,如果光标下一行没有,就会追加到当前行
     * @param insertText {string} 插入的内容
     * @param pos {startLineNumber: number, startColumn: number, endLineNumber: number, endColumn: number} 插入的具体位置
     * */
    insertCode: (text: string, pos?: {
        startLineNumber: number,
        startColumn: number,
        endLineNumber: number,
        endColumn: number
    }) => void;
    /** 改变snack模块props */
    updateSnackModules: (key: string, val: any) => void;
}

interface ConstDataProps {
    sdk?: SnackSDK;
    /** snack组件实例 */
    snackClass?: CodeEditorSnackClassProps;
    /** snack组件加载完成timer */
    snackTimer?: NodeJS.Timeout;
}

const CodeEditor: FunctionComponent<CodeEditorProps> = (props: CodeEditorProps) => {
    const {
        className,
        style,
        id,
        language,
        zoomLength = 300,
        theme = 'vs-light',
        resize = true,
        editorLanguage = 'javascript',
        disabledSelectLanguage,
        languageList,
        showExpand = true,
        showFullScreen = true,
        showFormat = true,
        topRightRender,
        width = '100%',
        height = '100%',
        value = '',
        disabled = false,
        suggestions,
        triggerCharacters,
        codeSnippet,
        help,
        isSearchCode,
        drag = true,
        dragMin = 200,
        monacoEditorProps,
        title,
        hideSelectLanguage,
        hideLineNumber,
        onClickCodeSnippet,
        onChange,
        onChangeLanguage,
        onMounted
    } = props;
    const [loading, setLoading] = useState<boolean>(true);
    const [snackModule, setSnackModule] = useState<any>();
    const boxRef = useRef<HTMLDivElement>(null);
    const constData = useRef<ConstDataProps>({});

    useEffect(() => {
        intl();
        return () => {
            clearTimeout(constData.current.snackTimer);
        }
    }, [])

    useEffect(() => {
        constData.current.snackClass?.setValue(value || '')
    }, [value])

    useEffect(() => {
        constData.current.snackClass?.setDisabled(disabled);
    }, [disabled])

    /** 改变模块 */
    const updateSnackModules = (key: string, val: any) => {
        if (constData.current.snackClass) {
            constData.current.snackClass.data[key] = val;
            constData.current.snackClass.$forceUpdate();
            constData.current.snackClass.editor?.focus();
        }
    };

    // 获取sdk
    const getSdk = async () => {
        if (constData.current.sdk) return constData.current.sdk;
        const sdk = new SnackSDK({
            service: Context.get('snackbar'),
            importMaps: {
                react: React,
                'react-dom': ReactDOM
            },
            runtime: true
        });
        constData.current.sdk = sdk;
        return sdk;
    }

    // 初始化
    const intl = async () => {
        setLoading(true);
        const sdk = await getSdk();
        const SnackClass = await sdk.createModule(
            {name: 'codeeditornew', type: 'code-editor'},
            {
                id,
                theme,
                language: language ? language : localeJson,
                zoomLength,
                editorLanguage,
                title,
                disabledSelectLanguage,
                hideSelectLanguage,
                hideLineNumber,
                languageList,
                showExpand,
                showFullScreen,
                showFormat,
                topRightRender,
                width,
                height,
                resize,
                value,
                disabled,
                suggestions,
                triggerCharacters,
                codeSnippet,
                help,
                isSearchCode,
                drag,
                dragMin,
                onClickCodeSnippet,
                onChange: onChangeCom,
                onChangeLanguage,
                monacoEditorProps
            }
        );
        setLoading(false);
        if (!SnackClass) {
            return;
        }
        const Com: any = () => SnackClass.FC();
        setSnackModule(<Com />);
        constData.current.snackTimer = setTimeout(() => {
            SnackClass.updateSnackModules = updateSnackModules;
            constData.current.snackClass = SnackClass;
            SnackClass.getMoveHeight = (str: string) => {
                const boxRefEle: HTMLDivElement | null = boxRef.current;
                if (!boxRefEle) return;
                boxRefEle.style.height = str;
            }
            onMounted && onMounted(SnackClass);
        })
    }

    // 改变值
    const onChangeCom = (val: string) => {
        onChange && onChange(val);
    }

    const SnackModuleMemo = useMemo(() => {
        return snackModule;
    }, [snackModule])

    const handleStyle = () => {
        const obj: React.CSSProperties = {
            ...style
        };
        if (width) obj.width = width;
        if (height) obj.height = height;
        return obj;
    }

    return (
        <div
            className={clsx(`${$prefixCls}-code-editor`, className)}
            style={handleStyle()}
            ref={boxRef}
        >
            {loading && <Loading />}
            {SnackModuleMemo}
        </div>
    )
}

export default CodeEditor;
