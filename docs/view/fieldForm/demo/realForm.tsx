export const searchForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Select from '@para-ui/core/Select';
import Button from '@para-ui/core/Button';
import Down from '@para-ui/icons/Down';
import Up from '@para-ui/icons/Up';

const AdvancedSearchForm = () => {
    const [fieldForm] = FieldForm.useForm();
    const [expand, setExpand] = React.useState(false);

    const getFields = () => {
        const count = expand ? 10 : 3;
        const children = [];
        for (let i = 0; i < count; i++) {
            children.push(
                <div key={i}>
                    {i % 3 !== 1 ? (
                        <FieldForm.Item
                            name={\`field-\${i}\`}
                            label={\`Field \${i}\`}
                            rules={[
                                {
                                    required: true,
                                    message: 'Input something!'
                                }
                            ]}
                        >
                            <TextField placeholder="placeholder" />
                        </FieldForm.Item>
                    ) : (
                        <FieldForm.Item
                            name={\`field-\${i}\`}
                            label={\`Field \${i}\`}
                            rules={[
                                {
                                    required: true,
                                    message: 'Select something!'
                                }
                            ]}
                            initialValue="1"
                        >
                            <Select
                                list={[
                                    {
                                        label: 'longlonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglonglong',
                                        value: '1'
                                    },
                                    {
                                        label: 'Option 2',
                                        value: '2'
                                    }
                                ]}
                            ></Select>
                        </FieldForm.Item>
                    )}
                </div>
            );
        }
        return children;
    };

    const onFinish = (values: any) => {
        console.log('Received values of form: ', values);
    };

    return (
        <FieldForm
            form={fieldForm}
            name="advanced_search"
            onFinish={onFinish}
        >
            <div>{getFields()}</div>
            <div style={{ textAlign: 'right' }}>
                <div>
                    <Button type="submit">搜索</Button>
                    <Button
                        variant="outlined"
                        onClick={() => {
                            fieldForm.resetFields();
                        }}
                        style={{ margin: '0 8px' }}
                    >
                        清除
                    </Button>
                    <Button
                        variant="text"
                        onClick={() => {
                            setExpand(!expand);
                        }}
                    >
                        {expand ? <Up /> : <Down />}Collapse
                    </Button>
                </div>
            </div>
        </FieldForm>
    );
};

return (
    <AdvancedSearchForm />
)`;

export const loginForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Checkbox from '@para-ui/core/Checkbox';
import Button from '@para-ui/core/Button';
import User from "@para-ui/icons/User";
import Lock from "@para-ui/icons/Lock";

return (
    <FieldForm
        name="login"
        initialValues={{ remember: true }}
        style={{ maxWidth: 360 }}
        onFinish={(values: any) => {
            console.log('Received values of form: ', values);
        }}
    >
        <FieldForm.Item
            name="username"
            rules={[{ required: true, message: 'Please input your Username!' }]}
        >
            <TextField
                addonBefore={<User />}
                placeholder="Username"
            />
        </FieldForm.Item>
        <FieldForm.Item
            name="password"
            rules={[{ required: true, message: 'Please input your Password!' }]}
        >
            <TextField
                addonBefore={<Lock />}
                type="password"
                placeholder="Password"
            />
        </FieldForm.Item>
        <FieldForm.Item>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <FieldForm.Item
                    name="remember"
                    valuePropName="checked"
                    noStyle
                >
                    <Checkbox label="Remember me" />
                </FieldForm.Item>
                <Button variant="text">Forgot password</Button>
            </div>
        </FieldForm.Item>

        <FieldForm.Item>
            <Button
                type="submit"
                style={{ width: '100%' }}
            >
                Log in
            </Button>
            <div>
                or <Button variant="text">Register now!</Button>
            </div>
        </FieldForm.Item>
    </FieldForm>)`;
