export const dynamicForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

return (
   <FieldForm
        name="dynamic_form_item"
        onFinish={(values: any) => {
            console.log('Received values of form:', values);
        }}
    >
        <FieldForm.List
            name="names"
            rules={[
                {
                    validator: async (_, names) => {
                        if (!names || names.length < 2) {
                            return Promise.reject(new Error('至少2名乘客'));
                        }
                    }
                }
            ]}
        >
            {(fields, { add, remove }, { errors }) => {
                return (
                    <>
                        {fields.map((field, index) => {
                            return (
                                <FieldForm.Item
                                    label={index === 0 ? '乘客' : ''}
                                    required={false}
                                    key={field.key}
                                    className="dynamic_form_item"
                                >
                                    <FieldForm.Item
                                        {...field}
                                        validateTrigger={['onChange', 'onBlur']}
                                        rules={[
                                            {
                                                required: true,
                                                whitespace: true,
                                                message: "请输入乘客姓名或删除此项。"
                                            }
                                        ]}
                                        noStyle
                                    >
                                        <TextField placeholder="乘客姓名" />
                                    </FieldForm.Item>
                                    {fields.length > 1 ? (
                                        <Button
                                            variant="text"
                                            onClick={() => remove(field.name)}
                                        >
                                            删除
                                        </Button>
                                    ) : null}
                                </FieldForm.Item>
                            );
                        })}
                        <FieldForm.Item>
                            <Button
                                variant="outlined"
                                onClick={() => add()}
                                style={{ marginRight: 8 }}
                            >
                                增加至尾部
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => {
                                    add('The head item', 0);
                                }}
                            >
                                增加至头部
                            </Button>
                            <FieldForm.ErrorList errors={errors} />
                        </FieldForm.Item>
                    </>
                );
            }}
        </FieldForm.List>
    </FieldForm> 
)`;

export const dynamicFormNestItem = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

return (
    <FieldForm
        name="dynamic_form_nest"
        onFinish={(values: any) => {
            console.log('Received values of form:', values);
        }}
        autoComplete="off"
    >
        <FieldForm.List name="users">
            {(fields, { add, remove }) => (
                <>
                    {fields.map(({ key, name, ...restField }) => (
                        <div
                            key={key}
                            className="dynamic_form_nest-item"
                        >
                            <FieldForm.Item
                                {...restField}
                                name={[name, 'first']}
                                rules={[{ required: true, message: 'Missing first name' }]}
                                style={{ marginRight: 8 }}
                            >
                                <TextField placeholder="First Name" />
                            </FieldForm.Item>
                            <FieldForm.Item
                                {...restField}
                                name={[name, 'last']}
                                rules={[{ required: true, message: 'Missing last name' }]}
                            >
                                <TextField placeholder="Last Name" />
                            </FieldForm.Item>
                            <Button
                                variant="text"
                                onClick={() => remove(name)}
                            >
                                删除
                            </Button>
                        </div>
                    ))}
                    <FieldForm.Item>
                        <Button
                            variant="outlined"
                            onClick={() => add()}
                        >
                            增加
                        </Button>
                    </FieldForm.Item>
                </>
            )}
        </FieldForm.List>
        <FieldForm.Item>
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;

export const dynamicFormComplex = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

const [fieldForm] = FieldForm.useForm();

return (
    <FieldForm
        form={fieldForm}
        name="dynamic_form_complex"
        autoComplete="off"
        initialValues={{ items: [{}] }}
    >
        <FieldForm.List name="items">
            {(fields, { add, remove }) => (
                <>
                    {fields.map(field => (
                        <div
                            key={field.key}
                            className="dynamic_form_complex-item"
                        >
                            <div className="dynamic_form_complex-item-header">
                                <h3>{\`item-\${field.key}\`}</h3>
                                <Button
                                    variant="text"
                                    onClick={() => {
                                        remove(field.name);
                                    }}
                                >
                                    删除Item
                                </Button>
                            </div>
                            <FieldForm.Item
                                label="Name"
                                name={[field.name, 'name']}
                            >
                                <TextField />
                            </FieldForm.Item>

                            <FieldForm.Item label="List">
                                <FieldForm.List name={[field.name, 'list']}>
                                    {(subFields, subOpt) => (
                                        <>
                                            {subFields.map(subField => (
                                                <div
                                                    key={subField.key}
                                                    className="dynamic_form_complex-sub-item"
                                                >
                                                    <FieldForm.Item
                                                        noStyle
                                                        name={[subField.name, 'first']}
                                                    >
                                                        <TextField placeholder="first" />
                                                    </FieldForm.Item>
                                                    <FieldForm.Item
                                                        noStyle
                                                        name={[subField.name, 'second']}
                                                    >
                                                        <TextField placeholder="second" />
                                                    </FieldForm.Item>
                                                    <Button
                                                        variant="text"
                                                        onClick={() => {
                                                            subOpt.remove(subField.name);
                                                        }}
                                                    >
                                                        删除subItm
                                                    </Button>
                                                </div>
                                            ))}
                                            <Button
                                                variant="outlined"
                                                onClick={() => subOpt.add()}
                                            >
                                                增加subItm
                                            </Button>
                                        </>
                                    )}
                                </FieldForm.List>
                            </FieldForm.Item>
                        </div>
                    ))}
                    <Button
                        variant="outlined"
                        onClick={() => add()}
                    >
                        增加Item
                    </Button>
                </>
            )}
        </FieldForm.List>

        <FieldForm.Item
            noStyle
            shouldUpdate
        >
            {() => (
                <div style={{background: '#eee'}}>
                    <pre>{JSON.stringify(fieldForm.getFieldsValue(), null, 2)}</pre>
                </div>
            )}
        </FieldForm.Item>
    </FieldForm>
)`;
export const dynamicRule = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Checkbox from '@para-ui/core/Checkbox';
import Button from '@para-ui/core/Button';

const [fieldForm] = FieldForm.useForm();

const [checkNick, setCheckNick] = React.useState(false);

React.useEffect(() => {
    fieldForm.validateFields(['nickname']);
}, [checkNick, fieldForm]);

const onCheckboxChange = (e: { target: { checked: boolean } }) => {
    setCheckNick(e.target.checked);
};

const onCheck = async () => {
    try {
        const values = await fieldForm.validateFields();
        console.log('Success:', values);
    } catch (errorInfo) {
        console.log('Failed:', errorInfo);
    }
};

return (
    <FieldForm
        form={fieldForm}
        name="dynamic_rule"
        style={{ maxWidth: 600 }}
    >
        <FieldForm.Item
            name="username"
            label="Name"
            rules={[{ required: true, message: 'Please input your name' }]}
        >
            <TextField placeholder="Please input your name" />
        </FieldForm.Item>
        <FieldForm.Item
            name="nickname"
            label="Nickname"
            rules={[{ required: checkNick, message: 'Please input your nickname' }]}
        >
            <TextField placeholder="Please input your nickname" />
        </FieldForm.Item>
        <FieldForm.Item>
            <Checkbox
                label="Nickname is required"
                checked={checkNick}
                onChange={onCheckboxChange}
            />
        </FieldForm.Item>
        <FieldForm.Item>
            <Button
                type="submit"
                onClick={onCheck}
            >
                提交
            </Button>
        </FieldForm.Item>
    </FieldForm>
)`