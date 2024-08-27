export const dynamicForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

return (
    <FieldForm
        name="dynamic_form_item"
        onFinish={onFinish}
    >
        <FieldForm.List
            name="names"
            rules={[
                {
                    validator: async (_, names) => {
                        if (!names || names.length < 2) {
                            return Promise.reject(new Error('At least 2 passengers'));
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
                                    label={index === 0 ? 'Passengers' : ''}
                                    required={false}
                                    key={field.key}
                                >
                                    <FieldForm.Item
                                        {...field}
                                        validateTrigger={['onChange', 'onBlur']}
                                        rules={[
                                            {
                                                required: true,
                                                whitespace: true,
                                                message: "Please input passenger's name or delete this field."
                                            }
                                        ]}
                                        noStyle
                                    >
                                        <TextField placeholder="passenger name" />
                                    </FieldForm.Item>
                                    {fields.length > 1 ? (
                                        <Button variant="text" onClick={() => remove(field.name)}>删除</Button>
                                    ) : null}
                                </FieldForm.Item>
                            );
                        })}
                        <FieldForm.Item>
                            <Button
                                variant="outlined"
                                onClick={() => add()}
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

const onFinish = (values: any) => {
    console.log('Received values of form:', values);
};

return (
    <FieldForm
        name="dynamic_form_nest"
        onFinish={onFinish}
        autoComplete="off"
    >
        <FieldForm.List name="users">
            {(fields, { add, remove }) => (
                <>
                    {fields.map(({ key, name, ...restField }) => (
                        <div key={key} className="dynamic_form_nest-item">
                            <FieldForm.Item
                                {...restField}
                                name={[name, 'first']}
                                rules={[{ required: true, message: 'Missing first name' }]}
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
                            <Button variant="text" onClick={() => remove(name)}>删除</Button>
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
                            <Button
                                variant="text"
                                onClick={() => {
                                    remove(field.name);
                                }}
                            >
                                删除Item
                            </Button>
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
            {() => <div>{/* <pre>{JSON.stringify(form.getFieldsValue(), null, 2)}</pre> */}</div>}
        </FieldForm.Item>
    </FieldForm>
)`;
