import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import dayjs from 'dayjs';
import FieldForm from 'src/FieldForm';
import type { FieldFormInstance } from 'src/FieldForm';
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
import Modal from 'src/Modal';
import SingleBox from 'src/SingleBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import { allForm, basicForm } from './demo/basicForm';
import {
    formMethod,
    nestMessages,
    storedUpper,
    providerForm,
    handleSelfFrom,
    dependenciesForm,
    getValuePropsForm
} from './demo/others';
import { layoutForm, multipleLayout } from './demo/layoutForm';
import { warningOnlyFrom, validateTriggerForm, validateOnlyForm } from './demo/validateForm';
import { dynamicForm, dynamicFormNestItem, dynamicFormComplex, dynamicRule } from './demo/dynamicForm';
import { complexForm, customizedFormControls } from './demo/complexForm';
import { searchForm, loginForm } from './demo/realForm';
import { useFormInstanceForm, watchForm, useWatchPreserveForm } from './demo/hooksForm';
import {
    API,
    FormItemAPI,
    FormListAPI,
    OperationAPI,
    FormErrorListAPI,
    FormProviderAPI,
    FormInstanceAPI,
    ValidateFieldsAPI,
    NamePathAPI,
    RuleAPI,
    FieldDataAPI,
    WatchOptionsAPI
} from './api';

import './index.scss';

interface FieldData {
    name: string | number | (string | number)[];
    value?: any;
    touched?: boolean;
    validating?: boolean;
    errors?: string[];
}
interface CustomizedFormProps {
    onChange: (fields: FieldData[]) => void;
    fields: FieldData[];
}

const CustomizedForm = ({ onChange, fields }: CustomizedFormProps) => (
    <FieldForm
        name="global_state"
        fields={fields}
        onFieldsChange={(_, allFields) => {
            onChange(allFields);
        }}
    >
        <FieldForm.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: 'Username is required!' }]}
        >
            <TextField />
        </FieldForm.Item>
    </FieldForm>
);
const CustomInput = ({ value, onChange, ...props }: any) => {
    const { status, errors } = FieldForm.Item.useStatus();
    console.log(value, status, errors);

    return (
        <TextField
            {...props}
            value={value}
            onChange={e => {
                onChange(e.target.value);
            }}
            className={`custom-input-${status}`}
            placeholder={(errors.length && errors[0]) || ''}
        />
    );
};
const ParaFieldForm: FunctionComponent = () => {
    const [fieldForm] = FieldForm.useForm();

    return (
        <FieldForm>
            <FieldForm.Item
                name="username"
                label="用户名"
                rules={[{ required: true, message: 'Please input your username!' }]}
            >
                <CustomInput />
            </FieldForm.Item>
        </FieldForm>
    );

    return (
        <div className={'parauiFieldForm-demo'}>
            <Title name={'表单'}>代码演示</Title>
            <CodeBox
                code={basicForm}
                title={'基本使用'}
                description={'基本的表单数据控制展示，包含初始化、验证、提交。'}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={formMethod}
                title={'方法调用'}
                description={
                    <div>
                        <p>FieldForm.useForm 创建 FieldForm 实例，用于管理所有数据状态。</p>

                        <br />
                        <p>
                            <b>注意：</b> useForm，只能用于函数组件。如果是在 Class Component 下，可以通过 ref 获取数据
                        </p>
                        <br />
                        <b>shouldUpdate：</b>
                        <p>
                            通过增量更新方式，只更新被修改的字段相关组件以达到性能优化目的。大部分场景下，只需要编写代码或者与
                            dependencies 属性配合校验即可。
                        </p>
                        <p>
                            而在某些特定场景，例如修改某个字段值后出现新的字段选项、或者纯粹希望表单任意变化都对某一个区域进行渲染。可以通过
                            shouldUpdate 修改 FieldForm.Item 的更新逻辑。
                        </p>
                        <br />
                        <ul>
                            <li>
                                1. 当 shouldUpdate 为 true 时（参考示例【动态增减表单项-嵌套】），FieldForm
                                的任意变化都会使该 FieldForm.Item 重新渲染。这对于自定义渲染一些区域十分有帮助。要注意
                                FieldForm.Item 里包裹的子组件必须由函数返回，否则 shouldUpdate 不会起作用。
                            </li>
                            <li>
                                2. 当 shouldUpdate
                                为方法时，表单的每次数值更新都会调用该方法，提供原先的值与当前的值，以供比较是否需要更新。
                            </li>
                        </ul>
                    </div>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <div></div>
            <CodeBox
                code={layoutForm}
                title={'布局'}
                description={
                    <div className="description">
                        <p>两种布局：水平、垂直。</p>
                        <br />
                        <b>水平布局：</b>
                        <ul>
                            <li>1. 默认标题右对齐</li>
                            <li>
                                2.
                                不设置标题宽度时，标题宽度为文字最多标题的宽度。可统一设置标题宽度，也可单独设置标题宽度。
                            </li>
                            <li>3. 建议标题高度不超过2行</li>
                        </ul>
                    </div>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            {/* <CodeBox
                code={multipleLayout}
                title={'混合布局'}
                description={'混合布局'}
                components={{ FieldForm, Button, TextField }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox> */}

            <CodeBox
                code={warningOnlyFrom}
                title={'非阻塞校验'}
                description={
                    <div>
                        <p>rule 添加 warningOnly 后，校验不再阻塞表单提交。</p>
                        <br />
                        <b>示例中有3项规则：</b>
                        <ul>
                            <li>1. 必填</li>
                            <li>2. 最少6个字符</li>
                            <li>3. 格式为url（设置为仅警告，不阻塞表单提交）</li>
                        </ul>
                        <p>若通过了必填及最少6个字符的校验，则格式校验为仅提示，仍可提交表单</p>
                    </div>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={validateTriggerForm}
                title={'校验时机'}
                description={
                    <ul>
                        <li>1. validateTrigger 设置校验时机</li>
                        <li>2. validateDebounce 设置校验频率</li>
                        <li>3. validateFirst 设置校验短路</li>
                    </ul>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={handleSelfFrom}
                title={'自定义校验'}
                description={
                    'FieldForm 具有自动收集数据并校验的功能，如果不需要这个功能，或者默认的校验无法满足业务需求，可以选择自行处理数据。'
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicRule}
                title={'动态校验规则'}
                description={'根据不同情况执行不同的校验规则。'}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dependenciesForm}
                title={'校验与更新依赖'}
                description={
                    <div>
                        <p>可以通过 dependencies 设置关联字段。当关联字段的值发生变化时，会触发校验与更新。</p>
                        <br />
                        <b>注意：dependencies 不应和 shouldUpdate 一起使用，因为这可能带来更新逻辑的混乱。</b>
                    </div>
                }
                components={{ FieldForm, TextField, JSON, Promise }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={complexForm}
                title={'FieldForm.Item 里多个元素的表单'}
                description={
                    <div>
                        <b>本示例主要演示 FieldForm.Item 内有多个元素时使用方式。</b>
                        <ul>
                            <li>
                                1. {`<FieldForm.Item name="field" />`}只会对它的直接子元素绑定表单功能。（例如直接包裹
                                TextField/Select）
                            </li>
                            <li>
                                2. 若 FieldForm.Item
                                前后还有一些文案或样式装点，或者一个表单项内有多个组件，可以使用内嵌的
                                FieldForm.Item，并给 FieldForm.Item 自定义 style 进行内联布局，或者添加 noStyle
                                ，将其作为纯粹的无样式绑定组件（无错误标题及提示）。
                            </li>
                        </ul>
                        <br />
                        <b>这里展示了三种场景：</b>
                        <ul>
                            <li>
                                Username：输入框后面有描述文案或其他组件，在 FieldForm.Item 内使用
                                {`<FieldForm.Item name="field" noStyle />`} 去绑定对应子组件。
                            </li>
                            <li>
                                Address：有两个组件，在 FieldForm.Item 内使用两个
                                {`<FieldForm.Item name="field" noStyle />`}
                                分别绑定对应组件。
                            </li>
                            <li>
                                BirthDate：有两个内联组件，错误信息展示各自组件下，使用两个
                                {`<FieldForm.Item name="field" />`}
                                分别绑定对应组件，并修改 style 使其内联布局。
                            </li>
                        </ul>
                        <br />
                        <b>
                            注意：在 label 对应的 FieldForm.Item 上不要在指定 name 属性，这个 Item 只作为布局作用。
                            更复杂的封装复用方式可以参考示例【自定义表单组件】。
                        </b>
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
                title={'自定义表单组件'}
                description={
                    <div>
                        <p>自定义或第三方的表单控件。</p>
                        <br />
                        <b>需遵循以下的约定：</b>
                        <ul>
                            <li>提供受控属性 value 或其它与 valuePropName 的值同名的属性。</li>
                            <li>提供 onChange 事件或 trigger 的值同名的事件。</li>
                        </ul>
                    </div>
                }
                components={{ parseInt, Promise }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={validateOnlyForm}
                title={'动态调整提交按钮的禁用状态'}
                description={
                    <div>
                        <p>通过在按钮组件里设置 validateFields 的 validateOnly 来动态调整提交按钮的禁用状态。</p>
                        <br />
                        <b>本示例为：</b>
                        <p>所有表单字段都校验通过后，提交按钮才可点击。</p>
                    </div>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicForm}
                title={'动态增减表单项'}
                description={
                    <div>
                        <b>本示例为：</b>
                        <ul>
                            <li>1. 可点击按钮增加至头部、尾部。</li>
                            <li>2. 可点击删除按钮，删除当前项。</li>
                            <li>3. 当数量少于2个时，提示：至少2名乘客。</li>
                        </ul>
                    </div>
                }
                components={{ Promise }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormNestItem}
                title={'动态增减表单项-多个表单字段'}
                description={
                    <div>
                        <p>嵌套表单字段需要对 field 进行拓展，将 field.name 应用于控制字段。</p>
                        <br />
                        <b>本示例与【动态增减表单项】的使用场景不同之处在于：</b>
                        <ul>
                            <li>
                                本示例有多个表单字段，即姓输入框+名输入框。且2个输入框的错误校验与提示为，分开校验与提示。
                            </li>
                        </ul>
                    </div>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormComplex}
                title={'动态增减表单项-嵌套'}
                description={'多个 FieldForm.List 嵌套的使用场景。'}
                components={{ JSON }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={nestMessages}
                title={'表单项 name 属性嵌套结构与校验信息'}
                description={
                    <div>
                        <b>本示例主要演示以下API的用法：</b>
                        <ul>
                            <li>1. 表单项 name 属性支持嵌套数据结构。</li>
                            <li>2. 通过 validateMessages 或 message 自定义校验信息模板。</li>
                        </ul>
                    </div>
                }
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
                        <b>CustomizedForm 组件代码如下：</b>
                        <div className="parauiFieldForm-demo__code">
                            <div>{`interface CustomizedFormProps {`}</div>
                            <div style={{ marginLeft: 20 }}>{`onChange: (fields: FieldData[]) => void;`}</div>
                            <div style={{ marginLeft: 20 }}>{`fields: FieldData[];`}</div>
                            <div>{`}`}</div>
                            <br />
                            <div>{`const CustomizedForm = ({ onChange, fields }: CustomizedFormProps) => (`}</div>
                            <div style={{ marginLeft: 20 }}>{`<FieldForm`}</div>
                            <div style={{ marginLeft: 40 }}>{`name="global_state"`}</div>
                            <div style={{ marginLeft: 40 }}>{`fields={fields}`}</div>
                            <div
                                style={{ marginLeft: 40 }}
                            >{`onFieldsChange={(_, allFields) => {onChange(allFields);}}`}</div>
                            <div style={{ marginLeft: 20 }}>{`>`}</div>
                            <div style={{ marginLeft: 40 }}>{`<FieldForm.Item`}</div>
                            <div style={{ marginLeft: 60 }}>{`name="username"`}</div>
                            <div style={{ marginLeft: 60 }}>{`label="Username"`}</div>
                            <div
                                style={{ marginLeft: 60 }}
                            >{`rules={[{ required: true, message: 'Username is required!' }]}`}</div>{' '}
                            <div style={{ marginLeft: 40 }}>{`>`}</div>
                            <div style={{ marginLeft: 60 }}>{`<TextField />`}</div>
                            <div style={{ marginLeft: 40 }}>{`</FieldForm.Item>`}</div>
                            <div style={{ marginLeft: 20 }}>{`</FieldForm>`}</div>
                            <div>{`);`}</div>
                        </div>
                        <br />
                        <p>通过 onFieldsChange 和 fields，可以把表单的数据存储到上层组件或者 Redux、dva。</p>
                        <br />
                        <b>注意： 将表单数据存储于外部容器并非好的实践，如无必要请避免使用。</b>
                    </div>
                }
                components={{ JSON, CustomizedForm }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={providerForm}
                title={'FieldForm.Provider'}
                description={
                    <div>
                        <p>通过 FieldForm.Provider 在表单间处理数据。</p>
                        <br />
                        <b>本示例中：</b>
                        <ul>
                            <li>
                                1. Modal 的确认按钮在 FieldForm 之外，通过 fieldForm.submit 方法，调用表单提交功能。
                            </li>
                            <li>2. {`反之，则推荐使用 <Button type="submit">提交</Button> 调用 web 原生提交逻辑。`}</li>
                        </ul>
                    </div>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>

            <CodeBox
                code={getValuePropsForm}
                title={'getValueProps + normalize'}
                description={
                    <div>
                        <p>配合 getValueProps 和 normalize，可以转换 value 的格式。</p>
                        <br />
                        <b>本示例中：</b>
                        <ul>
                            <li>1. getValueProps 将时间戳转成 dayjs 对象再传给 DatePicker。</li>
                            <li>2. normalize 将 DatePicker 的值转换为时间戳，再放入 FieldForm 中</li>
                        </ul>
                    </div>
                }
                components={{ dayjs }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={useFormInstanceForm}
                title={'Hooks-useFormInstance'}
                description={'获取当前上下文正在使用的 FieldForm 实例，常见于封装子组件消费无需透传 FieldForm 实例。'}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={watchForm}
                title={'Hooks-useWatch'}
                description={'useWatch 监听字段变化，同时仅当该字段变化时重新渲染。'}
                components={{ JSON }}
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={useWatchPreserveForm}
                title={'Hooks-useWatch-监听非注册字段'}
                description={
                    'useWatch 默认只监听在 Form 中注册的字段，如果需要监听非注册字段，可以通过配置 preserve 进行监听。'
                }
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
            <CodeBox
                code={allForm}
                title={'所有表单'}
                description={
                    <div>
                        <ul>
                            <li>1. 所有数据录入组件调用</li>
                            <li>2. 设置表单组件禁用态</li>
                            <li>
                                3. 自定义校验
                                <p style={{ marginLeft: '20px' }}>{`（1）validateStatus：校验状态，可选 'error'。`}</p>
                                <p style={{ marginLeft: '20px' }}>（2）helperText：设置校验文案。</p>
                            </li>
                        </ul>
                    </div>
                }
            >
                <div className="parauiFieldForm-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <APITable
                data={API}
                subTitle={'FieldForm'}
            />
            <APITable
                data={FormItemAPI}
                subTitle={'FieldForm.Item（表单字段组件，用于数据双向绑定、校验、布局等。）'}
                showApi={false}
            />
            <div
                className="parauiFieldForm-demo__desc"
                style={{ marginTop: 16 }}
            >
                <p>
                    <b>注意：</b>被设置了 name 属性的 FieldForm.Item 包装的控件，表单控件会自动添加 value（或
                    valuePropName 指定的其他属性） onChange（或 trigger 指定的其他属性），数据同步将被 FieldForm
                    接管，这会导致以下结果：
                </p>
                <br />
                <ul>
                    <li>
                        1. 不再需要也不应该用 onChange 来做数据收集同步（可以使用 FieldForm 的
                        onValuesChange），但还是可以继续监听 onChange 事件。
                    </li>
                    <li>
                        2. 不能用控件的 value 或 defaultValue 等属性来设置表单的值，默认值可以用 FieldForm 里的
                        initialValues 来设置。注意 initialValues 不能被 setState 动态更新，需要用 setFieldsValue
                        来更新。
                    </li>
                    <li>3. 不应该用 setState，可以使用 fieldForm.setFieldsValue 来动态改变表单值。</li>
                </ul>
            </div>

            <APITable
                data={FormListAPI}
                subTitle={'FieldForm.List（为字段提供数组化管理。）'}
                showApi={false}
            />
            <p
                className="parauiFieldForm-demo__desc"
                style={{ marginTop: 16 }}
            >
                <b>注意：</b>FieldForm.List 下的字段不应该配置 initialValue，始终应该通过 FieldForm.List 的 initialValue
                或者 FieldForm 的 initialValues 来配置。
            </p>

            <APITable
                data={OperationAPI}
                subTitle={'operation（FieldForm.List 渲染表单相关操作函数。）'}
                showApi={false}
            />
            <APITable
                data={FormErrorListAPI}
                subTitle={'FieldForm.ErrorList（错误展示组件，仅限配合 FieldForm.List 的 rules 一同使用）'}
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
            {/* hooks begin */}
            <div>
                <h4 className="parauiFieldForm-demo__title">Hooks</h4>

                <div>
                    <h5 className="parauiFieldForm-demo__sub-title">FieldForm.useForm</h5>
                    <div className="parauiFieldForm-demo__code">type FieldForm.useForm = (): [FormInstance]</div>
                    <div className="parauiFieldForm-demo__desc">
                        创建 Form 实例，用于管理所有数据状态。参考示例【方法调用】。
                    </div>
                </div>

                <div>
                    <h5 className="parauiFieldForm-demo__sub-title">FieldForm.useFormInstance</h5>
                    <div className="parauiFieldForm-demo__code">type FieldForm.useFormInstance = (): FormInstance</div>
                    <div className="parauiFieldForm-demo__desc">
                        获取当前上下文正在使用的 FieldForm 实例，常见于封装子组件消费无需透传 FieldForm
                        实例。参考示例【useFormInstance】。
                    </div>
                </div>

                <div>
                    <h5 className="parauiFieldForm-demo__sub-title">FieldForm.useWatch</h5>
                    <div className="parauiFieldForm-demo__code">{`type FieldForm.useWatch = (namePath: NamePath | (selector: (values: Store)) => any, formInstance?: FormInstance | WatchOptions): Value`}</div>
                    <div className="parauiFieldForm-demo__desc">
                        <ul>
                            <li>1. 用于直接获取 fieldForm 中字段对应的值。参考示例【字段监听 Hooks】。</li>
                            <li>
                                2. 若组件被包裹在 FieldForm.Item 内部，可以省略第二个参数，FieldForm.useWatch
                                会自动找到上层最近的 FormInstance。参考示例【动态调整提交按钮的禁用状态】
                            </li>
                            <li>
                                3. useWatch 默认只监听在 FieldForm 中注册的字段，如果需要监听非注册字段，可以通过配置
                                preserve 进行监听。参考示例【Hooks-useWatch-监听非注册字段】。
                            </li>
                        </ul>
                    </div>
                </div>

                {/* <div>
                    <h5 className="parauiFieldForm-demo__sub-title">FieldForm.Item.useStatus</h5>
                    <div className="parauiFieldForm-demo__code">
                        {`type FieldForm.Item.useStatus = (): { status: ValidateStatus | undefined, errors: ReactNode[], warnings: ReactNode[] }`}
                    </div>
                    <div className="parauiFieldForm-demo__desc">
                        <p>
                            可用于获取当前 FieldForm.Item 的校验状态，如果上层没有 FieldForm.Item，status 将会返回
                            undefined。
                        </p>
                        <p>errors 和 warnings，可用于获取当前 FieldForm.Item 的错误信息和警告信息</p>
                    </div>
                </div> */}
            </div>
            {/* hooks end */}

            {/* Interface begin */}
            <div>
                <h4 className="parauiFieldForm-demo__title">Interface</h4>

                <APITable
                    data={ValidateFieldsAPI}
                    subTitle={'ValidateConfig'}
                    showApi={false}
                />

                <APITable
                    data={NamePathAPI}
                    subTitle={'NamePath'}
                    showApi={false}
                />

                <div>
                    <h5 className="parauiFieldForm-demo__sub-title">GetFieldsValue</h5>

                    <div className="parauiFieldForm-demo__desc">
                        <p>getFieldsValue 提供了多种重载方法：</p>
                        <h6 style={{ fontSize: 16, margin: '10px 0' }}>
                            一、 getFieldsValue(nameList?: true | NamePath[], filterFunc?: FilterFunc)
                        </h6>
                        <ul>
                            <li>
                                1. 当不提供 nameList 时，返回所有注册字段，这也包含 List 下所有的值（即便 List
                                下没有绑定 Item）。
                            </li>
                            <li>
                                2. 当 nameList 为 true 时，返回 store 中所有的值，包含未注册字段。例如通过
                                setFieldsValue 设置了不存在的 Item 的值，也可以通过 true 全部获取。
                            </li>
                            <li>
                                3. 当 nameList 为数组时，返回规定路径的值。需要注意的是，nameList
                                为嵌套数组。例如你需要某路径值应该如下
                            </li>
                        </ul>
                    </div>
                    <div className="parauiFieldForm-demo__code">
                        {`// 单个路径`}
                        <br />
                        {`fieldForm.getFieldsValue([['user', 'age']]);`}
                        <br />
                        {`// 多个路径`}
                        <br />
                        {`fieldForm.getFieldsValue([`}
                        <br />
                        <div style={{ marginLeft: 20 }}>{`['user', 'age'],`}</div>
                        <div style={{ marginLeft: 20 }}>{`['preset', 'account'],`}</div>
                        {`]);`}
                    </div>

                    <h6 style={{ fontSize: 16, margin: '10px 0' }}>
                        二、 {`getFieldsValue({ strict?: boolean, filter?: FilterFunc })`}
                    </h6>
                    <div className="parauiFieldForm-demo__desc">
                        {` 当 strict 为 true 时会仅匹配 Item 的值。例如 { list: [{ bamboo: 1, little: 2 }] } 中，如果 List 仅绑定了 bamboo 字段，那么 getFieldsValue({ strict: true }) 会只获得 { list: [{ bamboo: 1 }] }。`}
                    </div>

                    <h6 style={{ fontSize: 16, margin: '10px 0' }}>FilterFunc</h6>
                    <div className="parauiFieldForm-demo__desc">
                        用于过滤一些字段值，meta 会返回字段相关信息。例如可以用来获取仅被用户修改过的值等等。
                    </div>
                    <div className="parauiFieldForm-demo__code">
                        {`type FilterFunc = (meta: { touched: boolean; validating: boolean }) => boolean;`}
                    </div>
                </div>
            </div>
            {/* Interface end */}

            <APITable
                data={FieldDataAPI}
                subTitle={'FieldData'}
                showApi={false}
            />
            <h4 className="parauiFieldForm-demo__title">Rule</h4>
            <div className="parauiFieldForm-demo__desc">
                Rule 支持接收 object 进行配置，也支持 function 来动态获取 fieldForm 的数据
            </div>
            <div className="parauiFieldForm-demo__code">
                {`type Rule = RuleConfig | ((form: FormInstance) => RuleConfig);`}
            </div>
            <APITable
                data={RuleAPI}
                // subTitle={'Rule'}
                showApi={false}
            />
            <APITable
                data={WatchOptionsAPI}
                subTitle={'WatchOptions'}
                showApi={false}
            />
            <h4 className="parauiFieldForm-demo__title">FAQ</h4>
            <h5 className="parauiFieldForm-demo__sub-title">Switch、Checkbox 为什么不能绑定数据？</h5>
            <div className="parauiFieldForm-demo__desc">
                FieldForm.Item 默认绑定值属性到 value 上，而 Switch、Checkbox 等组件的值属性为 checked。你可以通过
                valuePropName 来修改绑定的值属性。
            </div>
            <div className="parauiFieldForm-demo__code">
                {`<FieldForm.Item name="fieldA" valuePropName="checked">`}
                <div style={{ marginLeft: 20 }}>{`<Switch />`}</div>
                {`</FieldForm.Item>`}
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">name 为数组时的转换规则？</h5>
            <div className="parauiFieldForm-demo__desc">
                {`当 name 为数组时，会按照顺序填充路径。当存在数字且 fieldForm store 中没有该字段时会自动转变成数组。因而如果需要数组为 key 时请使用 string 如：['1', 'name']。`}
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">为什么 FieldForm.Item 下的子组件 defaultValue 不生效？</h5>
            <div className="parauiFieldForm-demo__desc">
                当你为 FieldForm.Item 设置 name 属性后，子组件会转为受控模式。因而 defaultValue 不会生效。你需要在
                FieldForm 上通过 initialValues 设置默认值。
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">为什么第一次调用 ref 的 FieldForm 为空？</h5>
            <div className="parauiFieldForm-demo__desc">
                ref 仅在节点被加载时才会被赋值，请参考 React 官方文档：
                <a href="https://reactjs.org/docs/refs-and-the-dom.html#accessing-refs">
                    https://reactjs.org/docs/refs-and-the-dom.html#accessing-refs
                </a>
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">
                FieldForm 的 initialValues 与 Item 的 initialValue 区别？
            </h5>
            <div className="parauiFieldForm-demo__desc">
                在大部分场景下，我们总是推荐优先使用 FieldForm 的 initialValues。只有存在动态字段时你才应该使用 Item 的
                initialValue。默认值遵循以下规则：
                <br />
                1. FieldForm 的 initialValues 拥有最高优先级
                <br />
                2. Field 的 initialValue 次之。多个同 name Item 都设置 initialValue 时，则 Item 的 initialValue 不生效
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">为什么 getFieldsValue 在初次渲染的时候拿不到值？</h5>
            <div className="parauiFieldForm-demo__desc">
                getFieldsValue 默认返回收集的字段数据，而在初次渲染时 FieldForm.Item
                节点尚未渲染，因而无法收集到数据。你可以通过 getFieldsValue(true) 来获取所有字段数据。
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">
                为什么 setFieldsValue 设置字段为 undefined 时，有的组件不会重置为空？
            </h5>
            <div className="parauiFieldForm-demo__desc">
                在 React 中，value 从确定值改为 undefined 表示从受控变为非受控，因而不会重置展示值（但是 FieldForm
                中的值确实已经改变）。你可以通过 HOC 改变这一逻辑：
            </div>
            <div className="parauiFieldForm-demo__code">
                {`const MyInput = ({`}
                <div style={{ marginLeft: 20 }}>{`// 强制保持受控逻辑`}</div>
                <div style={{ marginLeft: 20 }}>{`value = '',`}</div>
                <div style={{ marginLeft: 20 }}>{`...rest`}</div>
                {`}) => <TextField value={value} {...rest} />;`}
                <br />
                <br />
                {`<FieldForm.Item name="my">`}
                <div style={{ marginLeft: 20 }}>{`<MyInput />`}</div>
                {`</FieldForm.Item>;`}
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">
                为什么字段设置 rules 后更改值 onFieldsChange 会触发三次？
            </h5>
            <div className="parauiFieldForm-demo__desc">
                字段除了本身的值变化外，校验也是其状态之一。因而在触发字段变化会经历以下几个阶段：
                <br />
                Trigger value change
                <br />
                Rule validating
                <br />
                Rule validated
                <br />
                {`在触发过程中，调用 isFieldValidating 会经历 false > true > false 的变化过程。`}
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">
                为什么 FieldForm.List 不支持 label 还需要使用 ErrorList 展示错误？
            </h5>
            <div className="parauiFieldForm-demo__desc">
                FieldForm.List 本身是 renderProps，内部样式非常自由。因而默认配置 label 和 error
                节点很难与之配合。如果你需要有样式的 label，可以通过外部包裹 FieldForm.Item 来实现。
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">
                为什么 FieldForm.Item 的 dependencies 对 FieldForm.List 下的字段没有效果？
            </h5>
            <div className="parauiFieldForm-demo__desc">
                FieldForm.List 下的字段需要包裹 FieldForm.List 本身的 name，比如：
            </div>
            <div className="parauiFieldForm-demo__code">
                {`<FieldForm.List name="users">`}
                <div style={{ marginLeft: 20 }}>{`{fields =>`}</div>
                <div style={{ marginLeft: 40 }}>{`fields.map(field => (`}</div>
                <div style={{ marginLeft: 60 }}>{`<React.Fragment key={field.key}>`}</div>
                <div style={{ marginLeft: 80 }}>{`<FieldForm.Item name={[field.name, 'name']} {...someRest1} />`}</div>
                <div style={{ marginLeft: 80 }}>{`<FieldForm.Item name={[field.name, 'age']} {...someRest1} />`}</div>
                <div style={{ marginLeft: 60 }}>{`</React.Fragment>`}</div>
                <div style={{ marginLeft: 40 }}>{`))`}</div>
                <div style={{ marginLeft: 20 }}>{`}`}</div>
                {`</FieldForm.List>`}
            </div>
            <div className="parauiFieldForm-demo__desc">{`依赖则是：['users', 0, 'name']`}</div>
            <h5 className="parauiFieldForm-demo__sub-title">为什么 normalize 不能是异步方法？</h5>
            <div className="parauiFieldForm-demo__desc">
                React 中异步更新会导致受控组件交互行为异常。当用户交互触发 onChange 后，通过异步改变值会导致组件 value
                不会立刻更新，使得组件呈现假死状态。如果你需要异步触发变更，请通过自定义组件实现内部异步状态。
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">
                setFieldsValue 不会触发 onFieldsChange 和 onValuesChange？
            </h5>
            <div className="parauiFieldForm-demo__desc">
                是的，change 事件仅当用户交互才会触发。该设计是为了防止在 change 事件中调用 setFieldsValue
                导致的循环问题。如果仅仅需要组件内消费，可以通过 useWatch 或者 Field.renderProps 来实现。
            </div>
            <h5 className="parauiFieldForm-demo__sub-title">为什么 FieldForm.Item 嵌套子组件后，不更新表单值？</h5>
            <div className="parauiFieldForm-demo__desc">
                FieldForm.Item 在渲染时会注入 value 与 onChange
                事件给子元素，当你的字段组件被包裹时属性将无法传递。所以以下代码是不会生效的：
            </div>
            <div className="parauiFieldForm-demo__code">
                {`<FieldForm.Item name="input">`}
                <div style={{ marginLeft: 20 }}>{`<div>`}</div>
                <div style={{ marginLeft: 40 }}>{`<h3>I am a wrapped Input</h3>`}</div>
                <div style={{ marginLeft: 40 }}>{`<TextField />`}</div>
                <div style={{ marginLeft: 20 }}>{`</div>`}</div>
                {`</FieldForm.Item>`}
            </div>
            <div className="parauiFieldForm-demo__desc">你可以通过 HOC 自定义组件形式来解决这个问题：</div>
            <div className="parauiFieldForm-demo__code">
                {`const MyInput = (props) => (`}
                <div style={{ marginLeft: 20 }}>{`<div>`}</div>
                <div style={{ marginLeft: 40 }}>{`<h3>I am a wrapped Input</h3>`}</div>
                <div style={{ marginLeft: 40 }}>{`<TextField {...props} />`}</div>
                <div style={{ marginLeft: 20 }}>{`</div>`}</div>
                {`);`}
                <br />
                <br />
                {`<FieldForm.Item name="input">`}
                <div style={{ marginLeft: 20 }}>{`<MyInput />`}</div>
                {`</FieldForm.Item>;`}
            </div>
        </div>
    );
};

export default ParaFieldForm;
