import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import FieldForm from 'src/FieldForm';
import Button from 'src/Button';
import TextField from 'src/TextField';
import SingleBox from 'src/SingleBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import basicForm from './demo/basicForm';
import { formMethod, watchForm } from './codeString';
import { layoutForm, multipleLayout, labelWrapFrom } from './demo/layoutForm';
import disableForm from './demo/disableForm';
import { warningOnlyFrom, validateTriggerForm, validateOnlyForm } from './demo/validateForm';
import { dynamicForm, dynamicFormNestItem, dynamicFormComplex } from './demo/dynamicForm';
import apiData from './api';

import './index.scss';

const ParaFieldForm: FunctionComponent = () => {
    return (
        <div className={'paraui-form-demo'}>
            <Title name={'表单'}>代码演示</Title>
            <CodeBox
                code={basicForm}
                title={'基本'}
                description={'表单'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={formMethod}
                title={'表单方法调用'}
                description={
                    '通过 Form.useForm 对表单数据域进行交互。（注意 useForm 是 React Hooks 的实现，只能用于函数组件。如果是在 Class Component 下，也可以通过 ref 获取数据域）'
                }
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={layoutForm}
                title={'表单布局'}
                description={'两种布局'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={multipleLayout}
                title={'表单混合布局'}
                description={'布局'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={disableForm}
                title={'表单禁用'}
                description={'设置表单组件禁用'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={labelWrapFrom}
                title={'表单标签可换行'}
                description={'使用 labelWrap 可以开启 label 换行（需设置label宽度）。'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={warningOnlyFrom}
                title={'非阻塞校验'}
                description={'rule 添加 warningOnly 后校验不再阻塞表单提交。'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={watchForm}
                title={'字段监听 Hooks'}
                description={'useWatch 允许你监听字段变化，同时仅当该字段变化时重新渲染。'}
                components={{ FieldForm, Button, TextField, SingleBox }}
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
                components={{ FieldForm, Button, TextField, SingleBox }}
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
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormNestItem}
                title={'动态增减嵌套字段'}
                description={'嵌套表单字段需要对 field 进行拓展，将 field.name 应用于控制字段。'}
                components={{ FieldForm, Button, TextField, SingleBox }}
            >
                <div className="para-form-demo-context">
                    <FieldForm />
                </div>
            </CodeBox>
            <CodeBox
                code={dynamicFormComplex}
                title={'复杂的动态增减表单项'}
                description={'多个 Form.List 嵌套的使用场景。'}
                components={{ FieldForm, Button, TextField, SingleBox }}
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
