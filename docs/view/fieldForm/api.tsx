/**
 * @author yaoxue
 * @date 2024/08/19
 * @description api
 */
import { RowsData } from '../../components/apiTable';

export const API: RowsData = [
    // {
    //     name: 'component',
    //     desc: '组件',
    //     type: 'string | Component | false',
    //     default: 'form'
    // },
    {
        name: 'form',
        desc: '设置由 useForm 创建的表单实例',
        type: 'FormInstance'
    },
    {
        name: 'name',
        desc: '表单名称，会作为表单字段 id 前缀使用',
        type: 'string'
    },
    {
        name: 'initialValues',
        desc: '表单默认值',
        type: 'object'
    },
    // {
    //     name: 'preserve',
    //     desc: '当字段被删除时保留字段值。可以通过 getFieldsValue(true) 来获取保留字段值',
    //     type: 'boolean',
    //     default: 'true'
    // },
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
        name: 'labelAlign',
        desc: 'label 文本对齐方式 (只有在属性 layout 为 horizontal 时有效)',
        type: 'left | right',
        default: 'right'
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
    },
    {
        name: 'validateMessages',
        desc: '验证提示模板。参考示例【表单项 name 属性嵌套结构与校验信息】',
        type: 'ValidateMessages'
    },
    {
        name: 'fields',
        desc: '通过状态管理（如 redux）控制表单字段，如非强需求不推荐使用。',
        type: 'FieldData[]'
    }
];

export const FormItemAPI = [
    // {
    //     name: 'getValueFromEvent',
    //     desc: '设置如何将 event 的值转换成字段值',
    //     type: '(..args: any[]) => any'
    // },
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
        name: 'getValueProps',
        desc: '为子元素添加额外的属性 (不建议通过 getValueProps 生成动态函数 prop，请直接将其传递给子组件)。参考示例【getValueProps + normalize】',
        type: '(value: any) => Record<string, any>'
    },
    {
        name: 'normalize',
        desc: '组件获取值后进行转换，再放入 FieldForm 中。不支持异步。参考示例【getValueProps + normalize】',
        type: '(value, prevValue, prevValues) => any'
    },
    {
        name: 'noStyle',
        desc: '为 true 时，无标题与错误提示，作为纯字段控件使用。当自身没有 validateStatus 而父元素存在有 validateStatus 的 FieldForm.Item 会继承父元素的 validateStatus',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'dependencies',
        desc: '设置依赖字段。参考示例【校验与更新依赖】',
        type: 'NamePath[]'
    },
    // {
    //     name: 'preserve',
    //     desc: '当字段被删除时保留字段值', // todo
    //     type: 'boolean',
    //     default: 'true'
    // },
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
        desc: 'label 文本对齐方式 (仅在属性 layout 为 horizontal 时有效)',
        type: 'left | right',
        default: 'right'
    },
    {
        name: 'labelWidth',
        desc: 'label 的宽度 (仅在属性 layout 为 horizontal 时有效)',
        type: 'number | string'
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
        desc: '自定义字段更新逻辑。参考示例【方法调用】、【动态增减表单项-嵌套】、【FieldForm.Provider】',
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
        desc: '当某一规则校验不通过时，是否停止剩下的规则的校验',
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
        desc: "校验状态，如不设置，则会根据校验规则自动生成，可选：'error'",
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
        name: 'hideError',
        desc: '是否隐藏帮助信息',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'noSpacing',
        desc: 'item之间是否有间距',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'layout',
        desc: '表单项布局',
        type: 'horizontal | vertical'
    }
];

export const FormListAPI = [
    {
        name: 'children',
        desc: '渲染函数',
        type: '(fields: Field[], operation: { add, remove, move }, meta: { errors }) => React.ReactNode'
    },
    {
        name: 'name',
        desc: '字段名，支持数组。List 本身也是字段，因而 getFieldsValue() 默认会返回 List 下所有值，你可以通过参数改变这一行为',
        type: 'NamePath'
    },
    {
        name: 'rules',
        desc: '校验规则，仅支持自定义规则',
        type: '{ validator, message }[]'
    }
];

export const OperationAPI = [
    {
        name: 'add',
        desc: '新增表单项',
        type: '(defaultValue?: any, insertIndex?: number) => void'
    },
    {
        name: 'move',
        desc: '移动表单项',
        type: '(from: number, to: number) => void'
    },
    {
        name: 'remove',
        desc: '删除表单项',
        type: '(index: number | number[]) => void'
    }
];

export const FormErrorListAPI = [
    {
        name: 'errors',
        desc: '错误列表',
        type: 'ReactNode[]'
    }
];

export const FormProviderAPI = [
    {
        name: 'onFormChange',
        desc: '子表单字段更新时触发',
        type: 'function(formName: string, info: { changedFields, forms })'
    },
    {
        name: 'onFormFinish',
        desc: '子表单提交时触发',
        type: 'function(formName: string, info: { values, forms })'
    }
];

export const FormInstanceAPI = [
    {
        name: 'getFieldError',
        desc: '获取对应字段名的错误信息',
        type: '(name: NamePath) => string[]'
    },
    {
        name: 'getFieldInstance',
        desc: '获取对应字段实例',
        type: '(name: NamePath) => any'
    },
    {
        name: 'getFieldsError',
        desc: '获取一组字段名对应的错误信息，返回为数组形式',
        type: '(nameList?: NamePath[]) => FieldError[]'
    },
    {
        name: 'getFieldsValue',
        desc: '获取一组字段名对应的值，会按照对应结构返回。默认返回现存字段值，当调用 getFieldsValue(true) 时返回所有值',
        type: 'GetFieldsValue'
    },
    {
        name: 'getFieldValue',
        desc: '获取对应字段名的值',
        type: '(name: NamePath) => any'
    },
    {
        name: 'isFieldsTouched',
        desc: '检查一组字段是否被用户操作过，allTouched 为 true 时检查是否所有字段都被操作过',
        type: '(nameList?: NamePath[], allTouched?: boolean) => boolean'
    },
    {
        name: 'isFieldTouched',
        desc: '检查对应字段是否被用户操作过',
        type: '(name: NamePath) => boolean'
    },
    {
        name: 'isFieldValidating',
        desc: '检查对应字段是否正在校验',
        type: '(name: NamePath) => boolean'
    },
    {
        name: 'resetFields',
        desc: '重置一组字段到 initialValues',
        type: '(fields?: NamePath[]) => void'
    },
    {
        name: 'setFields',
        desc: '设置一组字段状态',
        type: '(fields: FieldData[]) => void'
    },
    {
        name: 'setFieldValue',
        desc: '设置表单的值（该值将直接传入 fieldForm store 中并且重置错误信息。如果你不希望传入对象被修改，请克隆后传入）',
        type: '(name: NamePath, value: any) => void'
    },
    {
        name: 'setFieldsValue',
        desc: '设置表单的值（该值将直接传入 fieldForm store 中并且重置错误信息。如果你不希望传入对象被修改，请克隆后传入）。如果你只想修改 FieldForm.List 中单项值，请通过 setFieldValue 进行指定',
        type: '(values) => void'
    },
    {
        name: 'submit',
        desc: '提交表单，与点击 submit 按钮效果相同',
        type: '() => void'
    },
    {
        name: 'validateFields',
        desc: '触发表单验证，设置 recursive 时会递归校验所有包含的路径',
        type: '(nameList?: NamePath[], config?: ValidateConfig) => Promise'
    }
];

export const ValidateFieldsAPI = [
    {
        name: 'validateOnly',
        desc: '仅校验内容而不会将错误信息展示到 UI 上',
        type: 'boolean'
    },
    {
        name: 'recursive',
        desc: '对提供的 nameList 与其子路径进行递归校验',
        type: 'boolean'
    },
    {
        name: 'dirty',
        desc: '可以很方便的仅校验用户操作过和被校验过的字段',
        type: 'boolean'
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
        type: 'NamePath[]'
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
        name: 'defaultField',
        desc: '仅在 type 为 array 类型时有效，用于指定数组元素的校验规则',
        type: 'rule'
    },
    {
        name: 'enum',
        desc: '是否匹配枚举中的值（需要将 type 设置为 enum）',
        type: 'any[]'
    },
    {
        name: 'fields',
        desc: '仅在 type 为 array 或 object 类型时有效，用于指定子元素的校验规则',
        type: 'Record<string, rule>'
    },
    {
        name: 'len',
        desc: 'string 类型时为字符串长度；number 类型时为确定数字； array 类型时为数组长度',
        type: 'number'
    },
    {
        name: 'max',
        desc: '必须设置 type：string 类型为字符串最大长度；number 类型时为最大值；array 类型时为数组最大长度',
        type: 'number'
    },
    {
        name: 'min',
        desc: '必须设置 type：string 类型为字符串最小长度；number 类型时为最小值；array 类型时为数组最小长度',
        type: 'number'
    },
    {
        name: 'message',
        desc: '错误信息，不设置时会通过模板自动生成',
        type: 'string'
    },
    {
        name: 'pattern',
        desc: '正则表达式匹配',
        type: 'RegExp'
    },
    {
        name: 'required',
        desc: '是否为必选字段',
        type: 'boolean'
    },
    {
        name: 'transform',
        desc: '将字段值转换成目标值后进行校验',
        type: '(value) => any'
    },
    {
        name: 'type',
        desc: '类型，常见有 string | number | boolean | url | email',
        type: 'string'
    },
    {
        name: 'validateTrigger',
        desc: '设置触发验证时机，必须是 FieldForm.Item 的 validateTrigger 的子集',
        type: 'string | string[]'
    },
    {
        name: 'validator',
        desc: '自定义校验，接收 Promise 作为返回值',
        type: '(rule, value) => Promise'
    },
    {
        name: 'warningOnly',
        desc: '仅警告，不阻塞表单提交',
        type: 'boolean'
    },
    {
        name: 'whitespace',
        desc: "如果字段仅包含空格则校验不通过，只在 type: 'string' 时生效",
        type: 'boolean'
    }
];

export const WatchOptionsAPI = [
    {
        name: 'form',
        desc: '指定 FieldForm 实例',
        type: 'FormInstance',
        default: '当前 context 中的 FieldForm'
    },
    {
        name: 'preserve',
        desc: '是否监视没有对应的 FieldForm.Item 的字段',
        type: 'boolean',
        default: 'false'
    }
];
