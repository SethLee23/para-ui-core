/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 源码字符串
 */
export const formMethod = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Select from '@para-ui/core/Select';
import Button from '@para-ui/core/Button';

const [fieldForm] = FieldForm.useForm();

const onGenderChange = (value: string) => {
    switch (value) {
        case 'male':
            fieldForm.setFieldsValue({ note: 'Hi, man!' });
        break;
        case 'female':
            fieldForm.setFieldsValue({ note: 'Hi, lady!' });
        break;
        case 'other':
            fieldForm.setFieldsValue({ note: 'Hi there!' });
        break;
        default:
    }
};

const onReset = () => {
    fieldForm.resetFields();
};

const onFill = () => {
    fieldForm.setFieldsValue({ note: 'Hello world!', gender: 'male' });
};

return (
    <FieldForm
        form={fieldForm}
        name="control-hooks"
        onFinish={(values: any) => console.log(values)}
    >
        <FieldForm.Item
            name="note"
            label="Note"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            name="gender"
            label="Gender"
            rules={[{ required: true }]}
        >
            <Select
                list={[
                    {
                        label: 'male',
                        value: 'male'
                    },
                    {
                        label: 'female',
                        value: 'female'
                    },
                    {
                        label: 'other',
                        value: 'other'
                    }
                ]}
                onChange={onGenderChange}
            />
        </FieldForm.Item>
        <FieldForm.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) => prevValues.gender !== currentValues.gender}
        >
            {({ getFieldValue }) =>
                getFieldValue('gender') === 'other' ? (
                    <FieldForm.Item
                        name="customizeGender"
                        label="Customize Gender"
                        rules={[{ required: true }]}
                    >
                        <TextField />
                    </FieldForm.Item>
                ) : null
            }
        </FieldForm.Item>
        <FieldForm.Item>
            <Button type="submit">提交</Button>
            <Button
                variant="outlined"
                onClick={onReset}
                style={{ marginLeft: 8 }}
            >
                重置
            </Button>
            <Button
                variant="text"
                onClick={onFill}
                style={{ marginLeft: 8 }}
            >
                填充
            </Button>
        </FieldForm.Item>
    </FieldForm>
)`;

export const watchForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

const [fieldForm] = FieldForm.useForm();

const nameValue = FieldForm.useWatch('name', fieldForm);
const customValue = FieldForm.useWatch(values => values.name || '', fieldForm);

return (
   <>
        <FieldForm
            form={fieldForm}
            layout="vertical"
            autoComplete="off"
        >
            <FieldForm.Item
                name="name"
                label="Name (Watch to trigger rerender)"
            >
                <TextField />
            </FieldForm.Item>
            <FieldForm.Item
                name="age"
                label="Age (Not Watch)"
            >
                <TextField />
            </FieldForm.Item>
        </FieldForm>

        <div>
            <p>Name Value: {nameValue}</p>
            <p>Custom Value: {customValue}</p>
        </div>
    </>
)`;

export const nestMessages = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

const validateMessages = {
    required: '\${label} is required!',
    types: {
        email: '\${label} is not a valid email!',
        number: '\${label} is not a valid number!'
    },
    number: {
        range: '\${label} must be between \${min} and \${max}'
    }
};

return (
   <FieldForm
        name="nest-messages"
        onFinish={(values: any) => {
            console.log(values);
        }}
        validateMessages={validateMessages}
    >
        <FieldForm.Item
            name={['user', 'name']}
            label="Name"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            name={['user', 'email']}
            label="Email"
            rules={[{ type: 'email' }]}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            name={['user', 'age']}
            label="Age"
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            name={['user', 'website']}
            label="Website"
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            name={['user', 'introduction']}
            label="Introduction"
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item>
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;

export const storedUpper = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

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

const CustomizedForm: React.FC<CustomizedFormProps> = ({ onChange, fields }) => (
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

const [fields, setFields] = React.useState<FieldData[]>([{ name: ['username'], value: 'test' }]);

return (
    <>
        <CustomizedForm
            fields={fields}
            onChange={newFields => {
                setFields(newFields);
            }}
        />
        <div style={{ maxWidth: 440, marginTop: 24, background: '#eee' }}>
            <pre>{JSON.stringify(fields, null, 2)}</pre>
        </div>
    </>
)`;

export const providerForm = `
import FieldForm from '@para-ui/core/FieldForm';
import InputNumber from "@para-ui/core/InputNumber";
import TextField from "@para-ui/core/TextField";
import Modal from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

interface UserType {
    name: string;
    age: string;
}

interface ModalFormProps {
    open: boolean;
    onCancel: () => void;
}

// 当 Modal 为 Form， 关闭弹框重置表单域
const useResetFormOnCloseModal = ({ fieldForm, open }: { fieldForm: FormInstance; open: boolean }) => {
    const prevOpenRef = React.useRef<boolean>();

    React.useEffect(() => {
        prevOpenRef.current = open;
    }, [open]);

    const prevOpen = prevOpenRef.current;

    React.useEffect(() => {
        if (!open && prevOpen) {
            fieldForm.resetFields();
        }
    }, [fieldForm, prevOpen, open]);
};

const ModalForm: React.FC<ModalFormProps> = ({ open, onCancel }) => {
    const [fieldForm] = FieldForm.useForm();

    useResetFormOnCloseModal({
        fieldForm,
        open
    });

    const onOk = () => {
        fieldForm.submit();
    };

    return (
        <Modal
            open={open}
            title={'Basic Modal'}
            onCancel={onCancel}
            onOk={onOk}
        >
            <FieldForm
                form={fieldForm}
                layout="vertical"
                name="userForm"
            >
                <FieldForm.Item
                    name="name"
                    label="用户姓名"
                    rules={[{ required: true }]}
                >
                    <TextField />
                </FieldForm.Item>
                <FieldForm.Item
                    name="age"
                    label="用户年龄"
                    rules={[{ required: true }]}
                >
                    <InputNumber />
                </FieldForm.Item>
            </FieldForm>
        </Modal>
    );
};

const [open, setOpen] = React.useState<boolean>(false);

const onFinish = (values: any) => {
    console.log('Finish:', values);
};

const showUserModal = () => {
    setOpen(true);
};

const hideUserModal = () => {
    setOpen(false);
};

return (
    <FieldForm.Provider
        onFormFinish={(name, { values, forms }) => {
            if (name === 'userForm') {
                const { basicForm } = forms;
                const users = basicForm.getFieldValue('users') || [];

                basicForm.setFieldsValue({ users: [...users, values] });
                setOpen(false);
            }
        }}
    >
        <FieldForm
            name="basicForm"
            onFinish={onFinish}
            style={{ maxWidth: 600 }}
        >
            <FieldForm.Item
                name="group"
                label="Group Name"
                rules={[{ required: true }]}
            >
                <TextField />
            </FieldForm.Item>

            {/* 创建一个隐藏字段，以使 Form 实例记录此字段 */}
            <FieldForm.Item
                name="users"
                noStyle
            />

            <FieldForm.Item
                label="User List"
                shouldUpdate={(prevValues, curValues) => prevValues.users !== curValues.users}
            >
                {({ getFieldValue }) => {
                    const users: UserType[] = getFieldValue('users') || [];

                    return users.length ? (
                        <div>
                            {users.map(user => (
                                <div key={user.name}>{\`\${user.name} - \${user.age}\`}</div>
                            ))}
                        </div>
                    ) : (
                        <div>No user yet.</div>
                    );
                }}
            </FieldForm.Item>

            <FieldForm.Item>
                <Button type="submit">提交</Button>
                <Button
                    style={{ margin: '0 8px' }}
                    onClick={showUserModal}
                    variant="outlined"
                >
                    新增用户
                </Button>
            </FieldForm.Item>

            <ModalForm
                open={open}
                onCancel={hideUserModal}
            />
        </FieldForm>
    </FieldForm.Provider>
)`;

export const handleSelfFrom = `
import FieldForm from '@para-ui/core/FieldForm';
import InputNumber from "@para-ui/core/InputNumber";

type ValidateStatus = Parameters<typeof FieldForm.Item>[0]['validateStatus'];
const validatePrimeNumber = (
    number: number
): {
    validateStatus: ValidateStatus;
    errorMsg: string | null;
} => {
    if (number === 11) {
        return {
            validateStatus: 'success',
            errorMsg: null
        };
    }
    return {
        validateStatus: 'error',
        errorMsg: 'The prime between 8 and 12 is 11!'
    };
};

const [number, setNumber] = React.useState<{
    value: number;
    validateStatus?: ValidateStatus;
    errorMsg?: string | null;
}>({ value: 11 });

const onNumberChange = (value: number) => {
    setNumber({
        ...validatePrimeNumber(value),
        value: value as number
    });
};

return (           
    <FieldForm>
        <FieldForm.Item
            label="8-12之间的质数"
            validateStatus={number.validateStatus}
            helperText={number.errorMsg}
        >
            <InputNumber
                min={8}
                max={12}
                value={number.value}
                onChange={onNumberChange}
            />
        </FieldForm.Item>
    </FieldForm>
)`;

export const dependenciesForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from "@para-ui/core/TextField";

const [fieldForm] = FieldForm.useForm();

return (
    <FieldForm
        form={fieldForm}
        name="dependencies"
        autoComplete="off"
    >
        <FieldForm.Item
            label="Password"
            name="password"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>

        <FieldForm.Item
            label="Confirm Password"
            name="password2"
            dependencies={['password']}
            rules={[
                {
                    required: true
                },
                ({ getFieldValue }) => ({
                    validator(_, value) {
                        if (!value || getFieldValue('password') === value) {
                            return Promise.resolve();
                        }
                        return Promise.reject(new Error('The new password that you entered do not match!'));
                    }
                })
            ]}
        >
            <TextField />
        </FieldForm.Item>

        <FieldForm.Item
            noStyle
            dependencies={['password2']}
        >
            {() => (
                <div  style={{background: '#eee'}}>
                    <p>
                        仅在password2更新时更新：
                    </p>
                    <pre>{JSON.stringify(fieldForm.getFieldsValue(), null, 2)}</pre>
                </div>
            )}
        </FieldForm.Item>
    </FieldForm>
)`;

export const getValuePropsForm = `
import dayjs from 'dayjs';
import FieldForm from '@para-ui/core/FieldForm';
import DatePicker from '@para-ui/core/DatePicker';
import Button from '@para-ui/core/Button';

const dateTimestamp = dayjs('2024-01-01').valueOf();
type FieldType = {
    date?: string;
};

return (
    <FieldForm
        name="getValueProps"
        initialValues={{ date: dateTimestamp }}
        onFinish={values => {
            console.log('Success:', values);
        }}
        autoComplete="off"
    >
        <FieldForm.Item<FieldType>
            label="Date"
            name="date"
            rules={[{ required: true }]}
            getValueProps={value => ({ value: value && dayjs(Number(value)) })}
            normalize={value => value && \`\${dayjs(value).valueOf()}\`}
        >
            <DatePicker />
        </FieldForm.Item>

        <FieldForm.Item>
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;
