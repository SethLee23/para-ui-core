import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import Form, { configListProps } from 'src/Form';
import Button from 'src/Button';
import TextField from 'src/TextField';
import SingleBox from 'src/SingleBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import { basicForm } from './codeString';
import apiData, { apiDataRefObject, apiDataRefDataProps, apiDataFormItemProps, apiDataFormItemTypeProps } from './api';

import './index.scss';

const configList: configListProps = [
    {
        label: '普通输入框',
        name: 'name',
        rules: {
            validate: {
                required: true,
                maxlength: 3,
                minLength: 2,
                /**
                 * 正则
                 */
                pattern: /123/,
            },
            message: {
                required: '这是必填的'
            }
        },
    },
    {
        label: '单选组',
        name: 'type',
        InputType: 'radioGroup',
        defaultValue: 'r1',
        list: [
            {
                label: 'radio1',
                name: 'r1'
            },
            {
                label: 'radio2',
                name: 'r2'
            },
        ],
        rules: {
            validate: {
                required: true
            },
            message: {
                required: '必选'
            }
        },
    },
    {
        label: '复选组',
        name: 'type2',
        InputType: 'checkGroup',
        list: [
            {
                label: 'checkGroup1',
                name: 't1'
            },
            {
                label: 'checkGroup2',
                name: 't2'
            },
        ],
    },
    {
        label: '下拉',
        name: 'dir',
        tips: '这个是提示',
        InputType: 'select',
        list: [
            {
                label: '选项1',
                value: 'sel1'
            },
            {
                label: '选项2',
                value: 'sel2'
            },
            {
                label: '选项3',
                value: 'sel3'
            }
        ],
    },
    {
        label: 'switch开关',
        name: 'switch1',
        InputType: 'switch',
    },
    {
        label: '文件类型',
        name: 'projectFile',
        InputType: 'file',
        buttonLabel: '选择文件1',
        rules: {
            validate: {
                required: true
            }
        }
    },
    {
        label: '点我（动态变动选项）',
        name: 'switch2',
        InputType: 'switch',
    },
    {
        label: '普通输入框(动态加的)',
        name: 'name3',
        hide: true,
        rules: {
            validate: {
                required: true,

            },
            message: {
                required: '这是必填的'
            }
        },
    },
    {
        label: '文本域',
        name: 'desc',
        InputType: 'textarea',
        defaultValue: 'defaultValue',
        rules: {
            validate: {
                diy1: (item, val) => {
                    console.log(123);
                    return val !== '123' || '值不能为123';
                },
                diy2: (item, val) => {
                    return val !== '123456';
                }
            },
            message: {
                diy2: '值不能为123456'
            }
        }
    },
    {
        label: '自定义类型',
        name: 'diy',
        InputType: SingleBox,
        rules: {
            validate: {
                required: true,

            },
        }
    },
    {
        label: '自定义类型1',
        name: 'diy1',
        InputType: (props) => {
            const { setValue, setError } = props
            const [error, setTError] = React.useState<boolean>(false);
            return (
                <TextField
                    error={error}
                    onChange={(e: any) => {
                        const val = e.target.value
                        setValue && setValue('diy', 'value', val);
                        if (val === '123') {
                            setValue && setValue('diy', 'status', false);
                            setError && setError('diy报错123');
                            setTError(true);
                        } else {
                            setValue && setValue('diy', 'status', val);
                            setError && setError(!val && '不能为空');
                            setTError(!val);
                        }
                    }}
                />
            )
        }

    }
]

const ParaForm: FunctionComponent = () => {
    const [list, setConfigList] = React.useState([...configList]);
    /**
     * 表单对象
     */
    const formCom = React.useRef<{ [name: string]: any }>({});
    /**
     * 校验表单
     */
    const submitFuc = () => {
        const formData = formCom.current.check();
        console.log(formData, formCom);
    }
    return (
        <div className={'paraui-form-demo'}>
            <Title name={'表单'}>代码演示</Title>
            <CodeBox
                code={basicForm}
                title={'基本'}
                description={'表单。'}
                components={{Form,Button,TextField,SingleBox}}
            >
                <div className="para-form-demo-context">
                    <Form
                        type="horizontal"
                        form={formCom}
                        configList={list}
                        onChange={(name, val) => {
                            if (name === 'switch2') {
                                const tArr = [...configList];
                                tArr[7].hide = !val;
                                setConfigList([...tArr]);
                            }
                        }}
                    />
                    <Button
                        variant="outlined"
                        onClick={submitFuc}
                    >
                        校验表单
                    </Button>
                </div>
            </CodeBox>
            <APITable data={apiData} subTitle={'FormProps'} showApi={false} />
            <APITable data={apiDataRefObject} subTitle={'RefObject'} showApi={false} />
            <APITable data={apiDataRefDataProps} subTitle={'RefDataProps'} showApi={false} />
            <APITable data={apiDataFormItemProps} subTitle={'FormItemProps'} showApi={false} />
            <APITable data={apiDataFormItemTypeProps} subTitle={'FormItemTypeProps 继承 FormItemProps'} showApi={false} />
        </div>
    );
};

export default ParaForm;
