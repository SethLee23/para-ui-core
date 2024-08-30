/**
 * @author yaoxue
 * @date 2024/08/19
 * @description api
 */
import { RowsData } from '../../components/apiTable';

export const API: RowsData = [
    {
        name: 'component',
        desc: '组件',
        type: 'string | Component | false',
        default: 'form'
    },
    {
        name: 'fields',
        desc: '通过状态管理（如 redux）控制表单字段，如非强需求不推荐使用。',
        type: 'FieldData[]'
    },
    {
        name: 'form',
        desc: '设置由 useForm 创建的表单实例',
        type: 'FormInstance'
    },
    {
        name: 'initialValues',
        desc: '表单默认值',
        type: 'object'
    },
    {
        name: 'name',
        desc: '表单名称，会作为表单字段 id 前缀使用',
        type: 'string'
    },
    {
        name: 'preserve',
        desc: '当字段被删除时保留字段值。可以通过 getFieldsValue(true) 来获取保留字段值',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'validateMessages',
        desc: '验证提示模板',
        type: 'ValidateMessages'
    },
    {
        name: 'validateTrigger',
        desc: '统一设置字段触发验证的时机',
        type: 'string | string[]',
        default: 'onChange'
    },
    {
        name: 'onFieldsChange',
        desc: '字段更新时触发回调事件',
        type: 'function(changedFields, allFields)'
    },
    {
        name: 'onFinish',
        desc: '提交表单且数据验证成功后回调事件',
        type: 'function(values)'
    },
    {
        name: 'onFinishFailed',
        desc: '提交表单且数据验证失败后回调事件',
        type: 'function({ values, errorFields, outOfDate })'
    },
    {
        name: 'clearOnDestroy',
        desc: '当表单被卸载时清空表单值',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'layout',
        desc: '表单布局',
        type: 'horizontal | vertical',
        default: 'vertical'
    },
    {
        name: 'colon',
        desc: '配置 FieldForm.Item 的 `colon` 的默认值。表示是否显示 label 后面的冒号 (只有在属性 layout 为 horizontal 时有效)',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'labelAlign',
        desc: 'label 文本对齐方式 (只有在属性 layout 为 horizontal 时有效)',
        type: 'left | right',
        default: 'right'
    },
    {
        name: 'labelWrap',
        desc: 'label 标签的文本换行方式 (只有在属性 layout 为 horizontal 且设置了 labelWidth 时有效)',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'labelWidth',
        desc: 'label 的宽度 (只有在属性 layout 为 horizontal 时有效)',
        type: 'number | string'
    },
    {
        name: 'disabled',
        desc: '设置表单组件禁用，仅对组件库组件生效',
        type: 'boolean',
        default: 'false'
    }
];

export const FormItemAPI = [
    {
        name: 'dependencies',
        desc: '设置依赖字段，说明见下方',
        type: 'NamePath[]'
    },
    {
        name: 'getValueFromEvent',
        desc: '设置如何将 event 的值转换成字段值',
        type: '(..args: any[]) => any'
    },
    {
        name: 'getValueProps',
        desc: '为子元素添加额外的属性 (不建议通过 getValueProps 生成动态函数 prop，请直接将其传递给子组件)',
        type: '(value: any) => Record<string, any>'
    },
    {
        name: 'initialValue',
        desc: '设置子元素默认值，如果与 FieldForm 的 initialValues 冲突则以 FieldForm 为准',
        type: 'string'
    },
    {
        name: 'name',
        desc: '字段名，支持数组',
        type: 'NamePath'
    },
    {
        name: 'valuePropName',
        desc: '子节点的值的属性。注意：Switch、Checkbox 的 valuePropName 应该是 checked，否则无法获取这个两个组件的值。该属性为 getValueProps 的封装，自定义 getValueProps 后会失效',
        type: 'value'
    },
    {
        name: 'normalize',
        desc: '组件获取值后进行转换，再放入 Form 中。不支持异步',
        type: '(value, prevValue, prevValues) => any'
    },
    {
        name: 'noStyle',
        desc: '为 true 时不带样式，作为纯字段控件使用。当自身没有 validateStatus 而父元素存在有 validateStatus 的 FieldForm.Item 会继承父元素的 validateStatus',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'preserve',
        desc: '当字段被删除时保留字段值',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'label',
        desc: 'label 标签的文本',
        type: 'ReactNode'
    },
    {
        name: 'labelProps',
        desc: 'label 的属性，具体属性参考 label 组件',
        type: 'object'
    },
    {
        name: 'labelAlign',
        desc: 'label 文本对齐方式 (只有在属性 layout 为 horizontal 时有效)',
        type: 'left | right',
        default: 'right'
    },
    {
        name: 'labelWrap',
        desc: 'label 标签的文本换行方式 (只有在属性 layout 为 horizontal 且设置了 labelWidth 时有效)',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'labelWidth',
        desc: 'label 的宽度 (只有在属性 layout 为 horizontal 时有效)',
        type: 'number | string'
    },
    {
        name: 'colon',
        desc: '配合 label 属性使用，表示是否显示 label 后面的冒号 (只有在属性 layout 为 horizontal 时有效)',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'required',
        desc: '必填样式是否显示。如不设置，则会根据校验规则自动生成',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'rules',
        desc: '校验规则，设置字段的校验逻辑',
        type: 'Rule[]'
    },
    {
        name: 'shouldUpdate',
        desc: '自定义字段更新逻辑，说明见下方',
        type: 'boolean | (prevValue, curValue) => boolean',
        default: 'false'
    },
    {
        name: 'trigger',
        desc: '设置收集字段值变更的时机',
        type: 'string',
        default: 'onChange'
    },
    {
        name: 'validateFirst',
        desc: '当某一规则校验不通过时，是否停止剩下的规则的校验。设置 parallel 时会并行校验',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'validateDebounce',
        desc: '设置防抖，延迟毫秒数后进行校验',
        type: 'number'
    },
    {
        name: 'validateStatus',
        desc: "校验状态，如不设置，则会根据校验规则自动生成，可选：'success' 'warning' 'error' 'validating'",
        type: 'string'
    },
    {
        name: 'validateTrigger',
        desc: '设置校验触发时机',
        type: 'string | string[]',
        default: 'onChange'
    },
    {
        name: 'helperText',
        desc: '帮助信息',
        type: 'ReactNode'
    },
    {
        name: 'hidden',
        desc: '是否隐藏字段（依然会收集和校验字段）',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'layout',
        desc: '表单项布局',
        type: 'horizontal | vertical'
    }
];

export const FormListAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];

export const OperationAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];

export const FormErrorListAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];

export const FormProviderAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];

export const FormInstanceAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];

export const NamePathAPI = [
    {
        name: 'NamePath',
        desc: 'NamePath',
        type: 'string | number | (string | number)[]'
    }
];

export const FieldDataAPI = [
    {
        name: 'errors',
        desc: '错误信息',
        type: 'string[]'
    },
    {
        name: 'warnings',
        desc: '警告信息',
        type: 'string[]'
    },
    {
        name: 'name',
        desc: '字段名称',
        type: 'NamePath'
    },
    {
        name: 'touched',
        desc: '是否被用户操作过',
        type: 'boolean'
    },
    {
        name: 'validating',
        desc: '是否正在校验',
        type: 'boolean'
    },
    {
        name: 'value',
        desc: '字段对应值',
        type: 'any'
    }
];

export const RuleAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];

export const ValidateMessagesAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];

export const WatchOptionsAPI = [
    {
        name: 'getFieldValue',
        desc: '获取指定字段值',
        type: 'function'
    }
];
