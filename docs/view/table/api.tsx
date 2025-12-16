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
        name: 'tableKey',
        desc: '表格唯一id,用来存储数据做索引',
        type: 'string'
    },
    {
        name: 'expirationTime',
        desc: '过期时间/ 单位天 默认7天 0为永久',
        type: 'number'
    },
    {
        name: 'rememberColumns',
        desc: '记住列,默认记住。加载表格的时候,获取本地储存的表格列信息,不过期,会重置过期时间。并且会删除掉已过期的其他表格记录本地表格列的信息。',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'align',
        desc: '对齐方式',
        type: 'left | center | right',
        default: 'left'
    },
    {
        name: 'fixedTable',
        desc: '是否等分表格,出滚动条',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'fixedColumn',
        desc: '固定列',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'dragColumn',
        desc: '拖动列',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'dragRow',
        desc: '拖动行',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'virtual',
        desc: '虚拟滚动',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'refresh',
        desc: '刷新表格',
        type: 'any'
    },
    {
        name: 'refreshInside',
        desc: '内置刷新，带url模式，默认开启',
        type: 'boolean'
    },
    {
        name: 'emptyProps',
        desc: '空状态属性',
        type: 'EmptyProps',
        default: '具体可以查看空状态组件用法'
    },
    {
        name: 'rowKey',
        desc: '指定每行key',
        type: 'string',
        default: 'key'
    },
    {
        name: 'url',
        desc: '请求地址',
        type: 'string'
    },
    {
        name: 'ctx',
        desc: '请求上下文',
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
        type: '[] | {list: []}'
    },
    {
        name: 'page',
        desc: '页数',
        type: 'number',
        default: '1'
    },
    {
        name: 'size',
        desc: '一页条数',
        type: 'number',
        default: '10'
    },
    {
        name: 'search',
        desc: '搜索条件',
        type: 'object | string'
    },
    {
        name: 'sizeArr',
        desc: '每页显示的条数选择',
        type: 'number[]',
        default: '[10, 20, 30]'
    },
    {
        name: 'pagination',
        desc: '是否分页',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'paginationType',
        desc: '分页模式',
        type: 'simple | complex',
        default: 'complex'
    },
    {
        name: 'autoPagination',
        desc: '自适应分页,根据外容器大小,改变分页模式',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'tableCell',
        desc: '渲染表格一行数据 (跟表格头部head里面的render参数互斥)',
        type: '(row: any, params: any) => ReactNode'
    },
    {
        name: 'operate',
        desc: '操作列',
        type: 'HeadDataProps'
    },
    {
        name: 'requestCallback',
        desc: '请求回调参数 requestCallback(data, cb) cb(data) 需要回调数据回来',
        type: '(data: any, cb: (data: any) => void) => void'
    },
    {
        name: 'showColumns',
        desc: '是否显示列 外 里面 不显示',
        type: 'outside | inside | false',
        default: 'inside'
    },
    {
        name: 'check',
        desc: '是否开启复选框',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'checkDefaultValue',
        desc: '默认复选框选中值',
        type: 'any[]'
    },
    {
        name: 'checkCount',
        desc: '显示已选条数，复选模式下默认开启',
        type: 'boolean'
    },
    {
        name: 'setCheck',
        desc: '设置复选框选中值',
        type: '(arr: any, data: any) => void'
    },
    {
        name: 'radio',
        desc: '是否开启单选',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'radioDefaultValue',
        desc: '默认单选选中值',
        type: 'string | number'
    },
    {
        name: 'setRadio',
        desc: '设置单选框选中值',
        type: '(val: any, data: any) => void'
    },
    {
        name: 'checkRememberPage',
        desc: '多选记住分页数据',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabledArr',
        desc: '选择框禁用',
        type: 'Array<string | number>'
    },
    {
        name: 'disabledArrStatus',
        desc: '选择框禁用时的状态, true选中/false不选中/null不显示',
        type: '{[name: string]: true | false | null}'
    },
    {
        name: 'beyondText',
        desc: '超出内容显示文字还是dom',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'serialNumber',
        desc: '是否显示序号 true显示 HeadDataProps配置详情,跟配置列一样',
        type: 'boolean | HeadDataProps',
        default: 'false'
    },
    {
        name: 'sortTable',
        desc: '是否开启排序',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'sortTableRadio',
        desc: '排序 多个/单个',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'defaultSortValue',
        desc: '默认排序值',
        type: '{[name: string]: OrderType}'
    },
    {
        name: 'filter',
        desc: '是否过滤',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'defaultFilterValue',
        desc: '默认过滤值',
        type: '{[name: string]: any[]}'
    },
    {
        name: 'paramsCallback',
        desc: '处理请求参数',
        type: '(data: any, cb: (handObj: ReqProps) => void) => void'
    },
    {
        name: 'formatter',
        desc: '用来格式化内容',
        type: '(row: any, item: any, val: any, index: number) => ReactNode'
    },
    {
        name: 'rowClassMapping',
        desc: '行class mapping',
        type: '{[name: string]: string;}'
    },
    {
        name: 'lineHeight',
        desc: '用来计算表格行数',
        type: 'number',
        default: '56'
    },
    {
        name: 'lineWidth',
        desc: '表格每列没设置宽度的默认宽度',
        type: 'number',
        default: '80'
    },
    {
        name: 'autoSize',
        desc: '是否自动计算表格函数',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'loading',
        desc: '加载',
        type: 'boolean'
    },
    {
        name: 'loadMore',
        desc: '加载更多',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'loadMoreRender',
        desc: '加载更多自定义',
        type: 'ReactNode'
    },
    {
        name: 'onClickMore',
        desc: '点击加载更多',
        type: '() => void'
    },
    {
        name: 'expandable',
        desc: '是否嵌套',
        type: 'Function'
    },
    {
        name: 'expandValue',
        desc: '默认展开项',
        type: 'string[]'
    },
    {
        name: 'expandMultiple',
        desc: '展开多个',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabledExpand',
        desc: '禁用展开项',
        type: 'string[]'
    },
    {
        name: 'onExpand',
        desc: '展开事件',
        type: '(row: any, status: ExpandableStatus) => void'
    },
    {
        name: 'onClickRow',
        desc: '点击行',
        type: '(row: any, e:any) => void'
    },
    {
        name: 'defaultExpandAllRows',
        desc: '是否展开所有行',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'onClickColumns',
        desc: '勾选列事件 a当前显示列 b当前点击项数据',
        type: '(a: any[], b?: any) => void'
    },
    {
        name: 'onSort',
        desc: '排序事件（一般用于本地数据）',
        type: 'data: { orderField?: string[], orderType: OrderType[] }'
    },
    {
        name: 'onError',
        desc: '接口错误回调,返回true,走组件内部错误处理',
        type: '(err: any) => (Promise<boolean | void> | (boolean | void))'
    },
    {
        name: 'filterSearchCallback',
        desc: '本地搜索过滤事件回调 true符合条件,false过滤数据',
        type: '(item: any, condition: { search?: any, filter?: any }) => boolean'
    },
    {
        name: 'getPopupContainer',
        desc: `浮层渲染节点，默认渲染到 body 上`,
        type: 'function(triggerNode)',
        default: '() => document.body'
    },
    {
        name: 'onDragRow',
        desc: '拖动行事件排序事件',
        type: '(list: any[], evt: any) => Promise<boolean | void> | (boolean | void)'
    },
    {
        name: 'columnsInfoEvent',
        desc: '表格列信息事件',
        type: '(columnsInfo: HeadDataProps[]) => void'
    },
    {
        name: 'onRefreshCallback',
        desc: '内部刷新事件回调',
        type: '(type: \'empty\' | \'refresh\') => void'
    },
];

export const apiHeadData: RowsData = [
    {
        name: 'name',
        desc: '数据属性',
        type: 'string'
    },
    {
        name: 'label',
        desc: '显示名',
        type: 'string'
    },
    {
        name: 'sort',
        desc: '是否排序',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'render',
        desc: '渲染函数 (跟表格tableCell参数互斥)',
        type: '(row: any, head?: any, val?: any, index?: number) => ReactNode'
    },
    {
        name: 'operateBtnRender',
        desc: '渲染操作列按钮',
        type: '(item: any, rowIndex: number) => OperateBtnProps'
    },
    {
        name: 'align',
        desc: '对齐方式',
        type: 'left | center | right',
        default: 'left'
    },
    {
        name: 'filter',
        desc: '是否过滤',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'filterRadio',
        desc: '过滤单选,还是多选',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'filterRender',
        desc: '过滤自定义渲染',
        type: '(item: {\n' +
            '        filterValue: any[];\n' +
            '        selectFilter: { [name: string]: any[] };\n' +
            '        headData: HeadDataProps;\n' +
            '        /** 组装 selectFilter 值 */\n' +
            '        setFilter: (selectFilter: { [name: string]: any[] }) => void;\n' +
            '    }) => ReactNode'
    },
    {
        name: 'filterMaxWidth',
        desc: '过滤浮层最大宽度',
        type: 'string | number'
    },
    {
        name: 'enums',
        desc: '枚举',
        type: 'any[]'
    },
    {
        name: 'selected',
        desc: '是否显示字段',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'fixed',
        desc: '滚动定位方向, 必须配合width使用',
        type: 'left | right'
    },
    {
        name: 'width',
        desc: '宽度',
        type: 'string | number'
    },
    {
        name: 'beyondText',
        desc: '超出内容显示文字还是dom',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'autoTips',
        desc: '超出不显示...',
        type: 'boolean'
    }
]

export default apiData;
