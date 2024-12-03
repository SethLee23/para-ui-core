/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'id',
        desc: 'id,唯一id',
        type: 'string'
    },
    {
        name: 'drag',
        desc: '拖动',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'dragMin',
        desc: '最小高度',
        type: 'number',
        default: '200'
    },
    {
        name: 'theme',
        desc: '主题',
        type: 'vs-dark | vs-light',
        default: 'vs-light'
    },
    {
        name: 'title',
        desc: '左上角标题',
        type: 'string'
    },
    {
        name: 'resize',
        desc: '是否监听屏幕变化',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'width',
        desc: '宽',
        type: 'string',
        default: '100%'
    },
    {
        name: 'height',
        desc: '高',
        type: 'string',
        default: '100%'
    },
    {
        name: 'disabled',
        desc: '禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'value',
        desc: '默认值',
        type: 'string',
    },
    {
        name: 'disabledSelectLanguage',
        desc: '禁用语言下拉框',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'hideSelectLanguage',
        desc: '隐藏语言下拉',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'hideLineNumber',
        desc: '是否隐藏行号',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'languageList',
        desc: '选择语言列表',
        type: '{ label: ReactNode; value: LanguageType }[]',
        default: '[\n' +
            '            {\n' +
            '                label: \'plaintext\',\n' +
            '                value: \'plaintext\'\n' +
            '            },\n' +
            '            {\n' +
            '                label: \'html\',\n' +
            '                value: \'html\'\n' +
            '            },\n' +
            '            {\n' +
            '                label: \'xml\',\n' +
            '                value: \'xml\'\n' +
            '            },\n' +
            '            {\n' +
            '                label: \'javascript\',\n' +
            '                value: \'javascript\'\n' +
            '            },\n' +
            '            {\n' +
            '                label: \'css\',\n' +
            '                value: \'css\'\n' +
            '            },\n' +
            '            {\n' +
            '                label: \'json\',\n' +
            '                value: \'json\'\n' +
            '            },\n' +
            '            {\n' +
            '                label: \'shell\',\n' +
            '                value: \'shell\'\n' +
            '            }\n' +
            '        ]'
    },
    {
        name: 'editorLanguage',
        desc: '编辑器语言',
        type: '\'html\' | \'xml\' | \'javascript\' | \'css\' | \'less\' | \'scss\' | \'json\' | \'typescript\' | \'java\' | \'mysql\' | \'go\' | \'shell\' | \'python\' | \'c\' | string',
        default: 'javascript'
    },
    {
        name: 'topRightRender',
        desc: '导航右边render',
        type: 'ReactNode'
    },
    {
        name: 'showFormat',
        desc: '是否显示格式化',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'showFullScreen',
        desc: '是否显示全局放大',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'showExpand',
        desc: '是否显示右侧解释',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'zoomLength',
        desc: '收缩宽度',
        type: 'munber',
        default: '300'
    },
    {
        name: 'rememberExpand',
        desc: '是否记录展开转态',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'suggestions',
        desc: '代码提示',
        type: 'SuggestionsPorps[]',
    },
    {
        name: 'triggerCharacters',
        desc: '提示字符',
        type: 'string[]'
    },
    {
        name: 'monacoEditorProps',
        desc: '复写编辑器属性(参考react-monaco-editor)',
        type: 'Record<string, any>'
    },
    {
        name: 'codeSnippet',
        desc: '代码片段',
        type: 'CodeSnippetProps[]'
    },
    {
        name: 'help',
        desc: '帮组',
        type: 'ReactNode'
    },
    {
        name: 'isSearchCode',
        desc: '判断搜索代码片段',
        type: '(item: CodeSnippetProps, val: string) => boolean'
    },
    {
        name: 'language',
        desc: '国际化',
        type: '{\n' +
            '        [name: string]: {\n' +
            '            [name: string]: any\n' +
            '        }\n' +
            '    }'
    },
    {
        name: 'onClickCodeSnippet',
        desc: '点击代码片段',
        type: '(item: CodeSnippetProps) => void'
    },
    {
        name: 'onChange',
        desc: 'change事件',
        type: '(val: string) => void'
    },
    {
        name: 'onChangeLanguage',
        desc: '改变语言',
        type: '(val: string) => void'
    },
    {
        name: 'onMounted',
        desc: '编辑器加载完成（只调用一次）',
        type: '(snackClass: CodeEditorSnackClassProps) => void'
    },
];
export const apiCodeEditorData: RowsData = [
    {
        name: 'editor',
        desc: '编辑器对象',
        type: 'Editor'
    },
    {
        name: 'monacoProviderRef',
        desc: '语言实例 补全代码',
        type: 'EditorProvider'
    },
    {
        name: 'setValue',
        desc: '设置value',
        type: '(str?: string) => void'
    },
    {
        name: 'setDisabled',
        desc: '设置禁用',
        type: '(bol: boolean) => void'
    },
    {
        name: 'formatDocument',
        desc: '格式化代码',
        type: '() => void'
    },
    {
        name: 'insertCode',
        desc: '代码插入 默认插入当前光标下一行,如果光标下一行没有,就会追加到当前行',
        type: '(text: string, pos?: {\n' +
            '        startLineNumber: number,\n' +
            '        startColumn: number,\n' +
            '        endLineNumber: number,\n' +
            '        endColumn: number\n' +
            '    }) => void'
    },
    {
        name: 'updateSnackModules',
        desc: '改变snack模块props',
        type: '(key: string, val: any) => void'
    },
]

export const apiSuggestionsPorpsData:RowsData = [
    {
        name: 'label',
        desc: '显示的提示内容',
        type: 'string'
    },
    {
        name: 'kind',
        desc: '提示前面的图标enum CompletionItemKind {\n' +
            '    Method = 0,\n' +
            '    Function = 1,\n' +
            '    Constructor = 2,\n' +
            '    Field = 3,\n' +
            '    Variable = 4,\n' +
            '    Class = 5,\n' +
            '    Struct = 6,\n' +
            '    Interface = 7,\n' +
            '    Module = 8,\n' +
            '    Property = 9,\n' +
            '    Event = 10,\n' +
            '    Operator = 11,\n' +
            '    Unit = 12,\n' +
            '    Value = 13,\n' +
            '    Constant = 14,\n' +
            '    Enum = 15,\n' +
            '    EnumMember = 16,\n' +
            '    Keyword = 17,\n' +
            '    Text = 18,\n' +
            '    Color = 19,\n' +
            '    File = 20,\n' +
            '    Reference = 21,\n' +
            '    Customcolor = 22,\n' +
            '    Folder = 23,\n' +
            '    TypeParameter = 24,\n' +
            '    User = 25,\n' +
            '    Issue = 26,\n' +
            '    Snippet = 27\n' +
            '}',
        type: 'CompletionItemKind'
    },
    {
        name: 'insertText',
        desc: '选择后粘贴到编辑器中的文字',
        type: 'string'
    },
    {
        name: 'detail',
        desc: '提示内容后的说明',
        type: 'string'
    }
]
export default apiData;
