import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import dayjs from 'dayjs';
import FieldForm from 'src/FieldForm';
import type { FormInstance } from 'src/FieldForm';
import Button from 'src/Button';
import Checkbox from 'src/Checkbox';
import TextField from 'src/TextField';
import Select from 'src/Select';
import CheckboxGroup, { CheckboxListProps } from 'src/CheckboxGroup';
import RadioGroup from 'src/RadioGroup';
import TextEditor from 'src/TextEditor';
import InputLang from 'src/InputLang';
import Selector from 'src/Selector';
import SelectorPicker from 'src/SelectorPicker';
import SelectInput from 'src/SelectInput';
import InputNumber from 'src/InputNumber';
import RangeInput from 'src/RangeInput';
import DynamicMultiBox from 'src/DynamicMultiBox';
import ArrowRight from '@para-ui/icons/ArrowRight';
import { IConfig, IErrors, IValueList } from 'src/DynamicMultiBox/interface';
import DatePicker from 'src/DatePicker';
import TimePicker from 'src/TimePicker';
import ComboSelect from 'src/ComboSelect';
import { TableProps, SelectedOptions } from 'src/ComboSelect/interface';
import Transfer, { IItemDataProps } from 'src/Transfer';
import Cascader from 'src/Cascader';
import Switch from 'src/Switch';
import Slider from 'src/Slider';
import Upload from 'src/Upload';
import SketchPicker from 'src/ColorPicker';
import Search from 'src/Search';
import AutoTips from 'src/AutoTips';
import SingleBox from 'src/SingleBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import basicForm from './demo/basicForm';
import {
    formMethod,
    watchForm,
    nestMessages,
    storedUpper,
    handleSelfFrom,
    dependenciesForm,
    getValuePropsForm
} from './demo/others';
import { layoutForm, multipleLayout, labelWrapFrom } from './demo/layoutForm';
import { warningOnlyFrom, validateTriggerForm, validateOnlyForm } from './demo/validateForm';
import { dynamicForm, dynamicFormNestItem, dynamicFormComplex, dynamicRule } from './demo/dynamicForm';
import { complexForm, customizedFormControls } from './demo/complexForm';
import apiData from './api';

import './index.scss';

const ParaFieldForm: FunctionComponent = () => {
    const [fieldForm] = FieldForm.useForm();

    return (
        <div className={'paraui-form-demo'}>
            <Title name={'表单'}>代码演示</Title>
            <CodeBox
                code={basicForm}
                title={'基本'}
                description={
                    <div>
                        <ul>
                            <li>1. 所有数据录入组件调用</li>
                            <li>2. 设置表单组件禁用态</li>
                            <li>
                                3. 自定义校验
                                <p
                                    style={{ marginLeft: '20px' }}
                                >{`（1）validateStatus：校验状态，可选 'success', 'warning', 'error', 'validating'。`}</p>
                                <p style={{ marginLeft: '20px' }}>（2）helperText：设置校验文案。</p>
                            </li>
                        </ul>
                    </div>
                }
                components={{
                    Math,
                    dayjs,
                    FieldForm,
                    Button,
                    TextField,
                    Checkbox,
                    Select,
                    CheckboxGroup,
                    RadioGroup,
                    TextEditor,
                    InputLang,
                    Selector,
                    SelectorPicker,
                    SelectInput,
                    InputNumber,
                    RangeInput,
                    DynamicMultiBox,
                    ArrowRight,
                    DatePicker,
                    TimePicker,
                    ComboSelect,
                    Transfer,
                    Cascader,
                    Switch,
                    Slider,
                    Upload,
                    SketchPicker,
                    Search,
                    SingleBox
                }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={formMethod}
                title={'表单方法调用'}
                description={
                    '通过 FieldForm.useForm 对表单数据域进行交互。（注意 useForm 是 React Hooks 的实现，只能用于函数组件。如果是在 Class Component 下，也可以通过 ref 获取数据域）'
                }
                components={{ FieldForm, Button, TextField, Select }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={layoutForm}
                title={'表单布局'}
                description={'两种布局'}
                components={{ FieldForm, Button, TextField, RadioGroup }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={multipleLayout}
                title={'表单混合布局'}
                description={'布局'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={labelWrapFrom}
                title={'表单标签可换行'}
                description={'使用 labelWrap 可以开启 label 换行（需设置label宽度）。'}
                components={{ FieldForm, Button, TextField, AutoTips }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={warningOnlyFrom}
                title={'非阻塞校验'}
                description={'rule 添加 warningOnly 后校验不再阻塞表单提交。'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={watchForm}
                title={'字段监听 Hooks'}
                description={'useWatch 允许你监听字段变化，同时仅当该字段变化时重新渲染。'}
                components={{ FieldForm, TextField }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={validateTriggerForm}
                title={'校验时机'}
                description={
                    '对于有异步校验的场景，过于频繁的校验会导致后端压力。可以通过 validateTrigger 改变校验时机，或者 validateDebounce 改变校验频率，或者 validateFirst 设置校验短路。'
                }
                components={{ FieldForm, Button, TextField }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={validateOnlyForm}
                title={'仅校验'}
                description={'通过 validateFields 的 validateOnly 可以动态调整提交按钮的 disabled 状态。'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicForm}
                title={'动态增减表单项'}
                description={'动态增加、减少表单项。add 方法参数可用于设置初始值。'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormNestItem}
                title={'动态增减嵌套字段'}
                description={'嵌套表单字段需要对 field 进行拓展，将 field.name 应用于控制字段。'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormComplex}
                title={'复杂的动态增减表单项'}
                description={'多个 FieldForm.List 嵌套的使用场景。'}
                components={{ FieldForm, Button, TextField, JSON }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={nestMessages}
                title={'嵌套结构与校验信息'}
                description={'name 属性支持嵌套数据结构。通过 validateMessages 或 message 自定义校验信息模板。'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={complexForm}
                title={'复杂一点的控件'}
                description={
                    <div>
                        这里演示 FieldForm.Item 内有多个元素的使用方式。 {`<FieldForm.Item name="field" />`}
                        只会对它的直接子元素绑定表单功能，例如直接包裹了
                        Input/Select。如果控件前后还有一些文案或样式装点，或者一个表单项内有多个控件，你可以使用内嵌的
                        FieldForm.Item 完成。你可以给 FieldForm.Item 自定义 style 进行内联布局，或者添加 noStyle
                        作为纯粹的无样式绑定组件。
                        <ul style={{ margin: '10px 0', padding: '20px', backgroundColor: '#f5f5f5' }}>
                            <li>{`<FieldForm.Item label="Field" name="field">`}</li>
                            <li style={{ marginLeft: '20px' }}>{`<Input />`}</li>
                            <li>{`</FieldForm.Item>`}</li>
                            <li>{`<FieldForm.Item label="Field">`}</li>
                            <li
                                style={{ marginLeft: '20px' }}
                            >{`<FieldForm.Item name="field" noStyle><Input /></FieldForm.Item> // 直接包裹才会绑定表单`}</li>
                            <li style={{ marginLeft: '20px' }}>{`<span>description</span>`}</li>
                            <li>{`</FieldForm.Item>`}</li>
                        </ul>
                        这里展示了三种典型场景：
                        <ul>
                            <li>
                                Username：输入框后面有描述文案或其他组件，在 FieldForm.Item 内使用
                                {`<FieldForm.Item name="field" noStyle />`} 去绑定对应子控件。
                            </li>
                            <li>
                                Address：有两个控件，在 FieldForm.Item 内使用两个
                                {`<FieldForm.Item name="field" noStyle />`}
                                分别绑定对应控件。{' '}
                            </li>
                            <li>
                                BirthDate：有两个内联控件，错误信息展示各自控件下，使用两个
                                {`<FieldForm.Item name="field" />`}
                                分别绑定对应控件，并修改 style 使其内联布局。
                            </li>
                        </ul>
                        <p>
                            注意，在 label 对应的 FieldForm.Item 上不要在指定 name 属性，这个 Item 只作为布局作用。
                            更复杂的封装复用方式可以参考下面的 自定义表单控件 演示。
                        </p>
                    </div>
                }
                components={{ FieldForm, Button, TextField, Select }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={customizedFormControls}
                title={'自定义表单控件'}
                description={
                    <div>
                        自定义或第三方的表单控件，也可以与 FieldForm 组件一起使用。只要该组件遵循以下的约定：
                        <ul>
                            <li>提供受控属性 value 或其它与 valuePropName 的值同名的属性。</li>
                            <li>提供 onChange 事件或 trigger 的值同名的事件。</li>
                        </ul>
                    </div>
                }
                components={{ FieldForm, Button, TextField, Select, parseInt }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={storedUpper}
                title={'表单数据存储于上层组件'}
                description={
                    <div>
                        通过 onFieldsChange 和 fields，可以把表单的数据存储到上层组件或者 Redux、dva 中，更多可参考
                        rc-field-form 示例。
                        <p>注意： 将表单数据存储于外部容器并非好的实践，如无必要请避免使用。</p>
                    </div>
                }
                components={{ FieldForm, Button, TextField, JSON }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={handleSelfFrom}
                title={'自行处理表单数据'}
                description={
                    'FieldForm 具有自动收集数据并校验的功能，但如果您不需要这个功能，或者默认的行为无法满足业务需求，可以选择自行处理数据'
                }
                components={{ FieldForm, InputNumber }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicRule}
                title={'动态校验规则'}
                description={'根据不同情况执行不同的校验规则。'}
                components={{ FieldForm, TextField, Checkbox, Button }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dependenciesForm}
                title={'校验与更新依赖'}
                description={
                    'FieldForm.Item 可以通过 dependencies 属性，设置关联字段。当关联字段的值发生变化时，会触发校验与更新。'
                }
                components={{ FieldForm, TextField, JSON }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={getValuePropsForm}
                title={'getValueProps + normalize'}
                description={
                    '配合 getValueProps 和 normalize，可以转换 value 的格式，如将时间戳转成 dayjs 对象再传给 DatePicker。'
                }
                components={{ FieldForm, DatePicker, Button, dayjs }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <APITable
                data={apiData}
                subTitle={'FieldFormProps'}
                showApi={false}
            />
        </div>
    );
};

export default ParaFieldForm;
