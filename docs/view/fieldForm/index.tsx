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
import Down from '@para-ui/icons/Down';
import Up from '@para-ui/icons/Up';
import User from '@para-ui/icons/User';
import Lock from '@para-ui/icons/Lock';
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
import { searchForm, loginForm } from './demo/realForm';
import {
    API,
    FormItemAPI,
    FormListAPI,
    OperationAPI,
    FormErrorListAPI,
    FormProviderAPI,
    FormInstanceAPI,
    NamePathAPI,
    RuleAPI,
    FieldDataAPI,
    WatchOptionsAPI,
} from './api';

import './index.scss';

const ParaFieldForm: FunctionComponent = () => {
    const [fieldForm] = FieldForm.useForm();

    return (
        <div className={'parauiFieldForm-demo'}>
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
                <div className="parauiFieldForm-demo-context">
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
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={layoutForm}
                title={'表单布局'}
                description={'两种布局'}
                components={{ FieldForm, Button, TextField, RadioGroup }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={multipleLayout}
                title={'表单混合布局'}
                description={'布局'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={labelWrapFrom}
                title={'表单标签可换行'}
                description={'使用 labelWrap 可以开启 label 换行（需设置label宽度）。'}
                components={{ FieldForm, Button, TextField, AutoTips }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={warningOnlyFrom}
                title={'非阻塞校验'}
                description={'rule 添加 warningOnly 后校验不再阻塞表单提交。'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={watchForm}
                title={'字段监听 Hooks'}
                description={'useWatch 允许你监听字段变化，同时仅当该字段变化时重新渲染。'}
                components={{ FieldForm, TextField }}
            >
                <div className="parauiFieldForm-demo-context">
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
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={validateOnlyForm}
                title={'仅校验'}
                description={'通过 validateFields 的 validateOnly 可以动态调整提交按钮的 disabled 状态。'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicForm}
                title={'动态增减表单项'}
                description={'动态增加、减少表单项。add 方法参数可用于设置初始值。'}
                components={{ FieldForm, Button, TextField, Promise }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormNestItem}
                title={'动态增减嵌套字段'}
                description={'嵌套表单字段需要对 field 进行拓展，将 field.name 应用于控制字段。'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormComplex}
                title={'复杂的动态增减表单项'}
                description={'多个 FieldForm.List 嵌套的使用场景。'}
                components={{ FieldForm, Button, TextField, JSON }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={nestMessages}
                title={'嵌套结构与校验信息'}
                description={'name 属性支持嵌套数据结构。通过 validateMessages 或 message 自定义校验信息模板。'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="parauiFieldForm-demo-context">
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
                <div className="parauiFieldForm-demo-context">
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
                components={{ FieldForm, Button, TextField, Select, parseInt, Promise }}
            >
                <div className="parauiFieldForm-demo-context">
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
                <div className="parauiFieldForm-demo-context">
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
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicRule}
                title={'动态校验规则'}
                description={'根据不同情况执行不同的校验规则。'}
                components={{ FieldForm, TextField, Checkbox, Button }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dependenciesForm}
                title={'校验与更新依赖'}
                description={
                    'FieldForm.Item 可以通过 dependencies 属性，设置关联字段。当关联字段的值发生变化时，会触发校验与更新。'
                }
                components={{ FieldForm, TextField, JSON, Promise }}
            >
                <div className="parauiFieldForm-demo-context">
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
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={searchForm}
                title={'高级搜索'}
                description={'高级搜索'}
                components={{ FieldForm, TextField, Select, Button, Down, Up }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={loginForm}
                title={'登录框'}
                description={'登录框'}
                components={{ FieldForm, TextField, Checkbox, Button, User, Lock }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <APITable
                data={API}
                subTitle={'FieldForm'}
            />
            <h5 className="parauiFieldForm-demo__sub-title">ValidateMessages</h5>
            <p className="parauiFieldForm-demo__desc">
                FieldForm 为验证提供了默认的错误提示信息，你可以通过配置 validateMessages
                属性，修改对应的提示模板。一种常见的使用方式，是配置国际化提示信息：
            </p>
            <div className="parauiFieldForm-demo__code">
                {`
                        const validateMessages = {
                            required: "'$\{name}' 是必选字段",
                            // ...
                        };`}
                <br />
                <br />
                {`<FieldForm validateMessages={validateMessages} />`}
            </div>
            <APITable
                data={FormItemAPI}
                subTitle={'FieldForm.Item'}
                showApi={false}
            />
            <p
                className="parauiFieldForm-demo__desc"
                style={{ marginTop: 16 }}
            >
                被设置了 name 属性的 FieldForm.Item 包装的控件，表单控件会自动添加 value（或 valuePropName
                指定的其他属性） onChange（或 trigger 指定的其他属性），数据同步将被 FieldForm 接管，这会导致以下结果：
            </p>
            <div className="parauiFieldForm-demo__desc">
                <ul>
                    <li>
                        1. 不再需要也不应该用 onChange 来做数据收集同步（可以使用 FieldForm 的
                        onValuesChange），但还是可以继续监听 onChange 事件。
                    </li>
                    <li>
                        2. 不能用控件的 value 或 defaultValue 等属性来设置表单域的值，默认值可以用 FieldForm 里的
                        initialValues 来设置。注意 initialValues 不能被 setState 动态更新，需要用 setFieldsValue
                        来更新。
                    </li>
                    <li>3. 不应该用 setState，可以使用 fieldForm.setFieldsValue 来动态改变表单值。</li>
                </ul>
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">dependencies</h5>
            <div className="parauiFieldForm-demo__desc">
                当字段间存在依赖关系时使用。如果一个字段设置了 dependencies
                属性。那么它所依赖的字段更新时，该字段将自动触发更新与校验。一种常见的场景，就是注册用户表单的“密码”与“确认密码”字段。“确认密码”校验依赖于“密码”字段，设置
                dependencies 后，“密码”字段更新会重新触发“校验密码”的校验逻辑。可以参考具体例子（校验与更新依赖）。
                <br />
                dependencies 不应和 shouldUpdate 一起使用，因为这可能带来更新逻辑的混乱。
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">shouldUpdate FieldForm</h5>
            <div className="parauiFieldForm-demo__desc">
                通过增量更新方式，只更新被修改的字段相关组件以达到性能优化目的。大部分场景下，你只需要编写代码或者与
                dependencies
                属性配合校验即可。而在某些特定场景，例如修改某个字段值后出现新的字段选项、或者纯粹希望表单任意变化都对某一个区域进行渲染。你可以通过
                shouldUpdate 修改 FieldForm.Item 的更新逻辑。
                <br />当 shouldUpdate 为 true 时，FieldForm 的任意变化都会使该 FieldForm.Item
                重新渲染。这对于自定义渲染一些区域十分有帮助，要注意 FieldForm.Item 里包裹的子组件必须由函数返回，否则
                shouldUpdate 不会起作用：
            </div>
            <div className="parauiFieldForm-demo__code">
                {`<FieldForm.Item shouldUpdate>`} <br />
                <div style={{ marginLeft: 20 }}>{`{() => {`}</div>
                <div
                    style={{ marginLeft: 40 }}
                >{`return <pre>{JSON.stringify(fieldForm.getFieldsValue(), null, 2)}</pre>;`}</div>
                <div style={{ marginLeft: 20 }}>{`}}`}</div>
                {`</FieldForm.Item>`}
            </div>
            <p className="parauiFieldForm-demo__desc">
                当 shouldUpdate
                为方法时，表单的每次数值更新都会调用该方法，提供原先的值与当前的值以供你比较是否需要更新。这对于是否根据值来渲染额外字段十分有帮助：
            </p>
            <div className="parauiFieldForm-demo__code">
                {`<Form.Item shouldUpdate={(prevValues, curValues) => prevValues.additional !== curValues.additional}>`}
                <div style={{ marginLeft: 20 }}>{`{() => {`}</div>
                <div style={{ marginLeft: 40 }}>{`return (`}</div>
                <div style={{ marginLeft: 60 }}>{`<Form.Item name="other">`}</div>
                <div style={{ marginLeft: 80 }}>{`<TextField />`}</div>
                <div style={{ marginLeft: 60 }}>{`</Form.Item>`}</div>
                <div style={{ marginLeft: 40 }}>{`);`}</div>
                <div style={{ marginLeft: 20 }}>{`}}`}</div>
                {`</Form.Item>`}
            </div>
            <APITable
                data={FormListAPI}
                subTitle={'FieldForm.List'}
                showApi={false}
            />
            <APITable
                data={OperationAPI}
                subTitle={'operation'}
                showApi={false}
            />
            <APITable
                data={FormErrorListAPI}
                subTitle={'FieldForm.ErrorList'}
                showApi={false}
            />

            <APITable
                data={FormProviderAPI}
                subTitle={'FieldForm.Provider'}
                showApi={false}
            />
            <APITable
                data={FormInstanceAPI}
                subTitle={'FormInstance'}
                showApi={false}
            />
            <h4>Hooks</h4>
            <h4>Interface</h4>
            <APITable
                data={NamePathAPI}
                subTitle={'NamePath'}
                showApi={false}
            />

            <APITable
                data={FieldDataAPI}
                subTitle={'FieldData'}
                showApi={false}
            />
            <APITable
                data={RuleAPI}
                subTitle={'Rule'}
                showApi={false}
            />

            <APITable
                data={WatchOptionsAPI}
                subTitle={'WatchOptions'}
                showApi={false}
            />
        </div>
    );
};

export default ParaFieldForm;
