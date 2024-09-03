/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import { RowsData } from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'options',
        desc: '数据源',
        type: 'OptionType[],'
    },
    {
        name: 'value',
        desc: '选中的值',
        type: '(string|number)[]'
    },
    {
        name: 'onChange',
        desc: '选中的值改变时的回调',
        type: '(value: (string|number)[],selectedOptions: OptionType[]) => void'
    },
    {
        name: 'onDropdownVisibleChange',
        desc: '弹出层显示状态改变时的回调',
        type: '(visible: boolean) => void'
    },
    {
        name: 'changeOnSelect',
        desc: '是否在选中时发生改变',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'expandTrigger',
        desc: '展开时触发的方式',
        type: 'click | hover',
        default: 'click'
    },
    {
        name: 'expandIcon',
        desc: '展开图标',
        type: 'React.ReactNode',
        default: '<Right/>'
    },
    {
        name: 'loadingIcon',
        desc: '动态加载展开的图标',
        type: 'React.ReactNode'
    },
    {
        name: 'expandJoin',
        desc: '展开时的连接符',
        type: 'String',
        default: ' , '
    },
    {
        name: 'fieldNames',
        desc: '字段名称',
        type: 'Object',
        default: '{ label: \'label\', value: \'value\', children: \'children\' }'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'Boolean',
        default: 'false'
    },
    {
        name: 'placeholder',
        desc: '占位符',
        type: 'String',
        default: '请选择'
    },
    {
        name: 'loadData',
        desc: '加载数据的方法',
        type: '(selectedOptions: OptionType[],setState?: React.Dispatch<React.SetStateAction<Option[]>>) => void'
    },
    {
        name: 'children',
        desc: '子节点',
        type: 'React.ReactNode'
    },
    {
        name: 'notFoundContent',
        desc: '空状态节点',
        type: 'React.ReactNode'
    },
    {
        name: 'loading',
        desc: '是否展示loading',
        type: 'boolean'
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
        type: 'ReactNode',
    }
];

export const apiOptionData: RowsData = [
    {
        name: 'label',
        desc: '选项',
        type: 'string'
    },
    {
        name: 'value',
        desc: '选中的值',
        type: 'string | number | null'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean'
    },
    {
        name: 'disableTitle',
        desc: '禁用标题',
        type: 'boolean'
    },
    {
        name: 'children',
        desc: '子选项',
        type: 'OptionType[]'
    },
    {
        name: 'loading',
        desc: '是否加载中',
        type: 'boolean'
    },
    {
        name: 'isLeaf',
        desc: '是否叶子节点',
        type: 'boolean'
    }
];

export default apiData;
