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
        name: 'rowKey',
        desc: '唯一值',
        type: 'string',
        default: 'key'
    },
    {
        name: 'refresh',
        desc: '刷新',
        type: 'any'
    },
    {
        name: 'value',
        desc: '值,单选返回对象,多选返回数组',
        type: 'Record<string, any>[] | Record<string, any>'
    },
    {
        name: 'defaultValue',
        desc: '默认值,不受控,单选返回对象,多选返回数组',
        type: 'Record<string, any>[] | Record<string, any>'
    },
    {
        name: 'layout',
        desc: '布局方式 左右 / 上下 / 无选中数据',
        type: 'lr | tb | list',
        default: 'lr'
    },
    {
        name: 'selectMode',
        desc: '选择模式 radio单选 check复选 undefined不存在选择',
        type: 'radio | check'
    },
    {
        name: 'nodeMode',
        desc: '节点模式, 叶子节点 / 分支节点',
        type: 'leaf | branch',
        default: 'branch'
    },
    {
        name: 'ctx',
        desc: '请求上下文',
        type: 'string'
    },
    {
        name: 'url',
        desc: '请求地址',
        type: 'string'
    },
    {
        name: 'method',
        desc: '请求方式',
        type: 'Post | Get',
        default: 'Get'
    },
    {
        name: 'data',
        desc: '本地数据源',
        type: 'any'
    },
    {
        name: 'pagination',
        desc: '是否分页',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'size',
        desc: '一页条数',
        type: 'number',
        default: '10'
    },
    {
        name: 'isLazy',
        desc: '是否懒加载 true为全量数据',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'params',
        desc: '请求参数',
        type: 'Record<string, any>'
    },
    {
        name: 'groupType',
        desc: '数据渲染分组',
        type: 'SelectorListTypeItem[]'
    },
    {
        name: 'groupRange',
        desc: '分组作用域',
        type: 'search | list | searchList',
        default: 'search'
    },
    {
        name: 'breadcrumbs',
        desc: '是否显示面包屑',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'breadcrumbsSeparator',
        desc: '面包屑中间符号',
        type: 'string',
        default: '-'
    },
    {
        name: 'showbreadcrumbsHead',
        desc: '是否展示首层',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'breadcrumbsHead',
        desc: '面包屑首层',
        type: 'BreadcrumbsListItem',
        default: '{label: 根}'
    },
    {
        name: 'search',
        desc: '搜索',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'searchBreadcrumbs',
        desc: '搜索结果面包屑文案',
        type: 'ReactNode',
        default: '搜索结果'
    },
    {
        name: 'searchPlaceholder',
        desc: '搜索Placeholder',
        type: 'ReactNode',
        default: '请输入'
    },
    {
        name: 'searchTrigger',
        desc: '搜索触发方式',
        type: 'onChange | onEnter',
        default: 'onChange'
    },
    {
        name: 'detail',
        desc: '是否具有详情',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'detailRender',
        desc: '详情渲染',
        type: '(item: SelectorAnyJson, bol: boolean) => (Promise<ReactNode> | ReactNode)'
    },
    {
        name: 'isAllCheck',
        desc: '是否全选, 只存在复选框的时候',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'disabled',
        desc: '禁用',
        type: 'string[] | boolean',
        default: 'false'
    },
    {
        name: 'disabledChild',
        desc: '禁用下级',
        type: 'string[] | boolean',
        default: 'false'
    },
    {
        name: 'error',
        desc: '是否显示错误',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'hideErrorDom',
        desc: 'true 没有错误的时候,不渲染; false 都渲染;null 不渲染,直接返回null',
        type: 'boolean | null'
    },
    {
        name: 'helperText',
        desc: '错误提示',
        type: 'ReactNode'
    },
    {
        name: 'fieldConfig',
        desc: '字段配置,对应数据字段',
        type: 'SelectorFieldConfigProps',
        default: '{\n' +
            '        mainTitle: \'label\',\n' +
            '        children: \'children\',\n' +
            '        parentId: \'parentId\',\n' +
            '        key: rowKey,\n' +
            '        type: \'type\',\n' +
            '    }'
    },
    {
        name: 'backDataFieldConfig',
        desc: '返回数据字段配置,对应数据字段',
        type: 'SelectorFieldConfigProps',
        default: '{\n' +
            '        mainTitle: \'label\',\n' +
            '        children: \'children\',\n' +
            '        parentId: \'parentId\',\n' +
            '        key: rowKey,\n' +
            '        type: \'type\',\n' +
            '    }'
    },
    {
        name: 'handNodeInfo',
        desc: '处理节点信息',
        type: '(item: SelectorAnyJson, isSearch: boolean) => SelectorAnyJson'
    },
    {
        name: 'handSelectorNodeInfo',
        desc: '处理选中数据的节点信息',
        type: '(item: SelectorAnyJson) => SelectorAnyJson'
    },
    {
        name: 'paramsCallback',
        desc: '处理请求参数',
        type: '(data: any) => Record<string, any>'
    },
    {
        name: 'requestCallback',
        desc: '请求回调参数 requestCallback(data, cb) cb(data) 需要回调数据回来',
        type: '(data: any, cb: (data: any) => void) => void'
    },
    {
        name: 'selectDataTitleRender',
        desc: '选中数据标题render',
        type: '(list?: SelectorAnyJson[]) => ReactNode'
    },
    {
        name: 'onSearch',
        desc: '搜索事件',
        type: '(val: string) => (Promise<SelectorAnyJson[]> | SelectorAnyJson[])'
    },
    {
        name: 'onSelect',
        desc: '选择事件,返回true不触发onChange事件',
        type: '(item: SelectorAnyJson | SelectorAnyJson[], bol: boolean, isAllCheck: boolean) => (Promise<boolean | void> | (boolean | void))'
    },
    {
        name: 'onChange',
        desc: '改变事件 val绑定值, node处理过的数据 rowData原始数据',
        type: '(val: Record<string, any>[] | Record<string, any> | null, node: Record<string, any>, rowData: Record<string, any>) => void'
    }
];
export default apiData;
