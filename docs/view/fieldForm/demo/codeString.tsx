/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 源码字符串
 */
export const formMethod = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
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
import Button from '@para-ui/core/Button';

const [fieldForm] = FieldForm.useForm();
const nameValue = FieldForm.useWatch('name', fieldForm);
const customValue = FieldForm.useWatch((values) => values.name || '', fieldForm);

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

const onFinish = (values: any) => {
  console.log(values);
};

return (
    <FieldForm
        name="nest-messages"
        onFinish={onFinish}
        // validateMessages={validateMessages}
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
console.log(fields, "fields")

return (
    <CustomizedForm
        fields={fields}
        onChange={newFields => {
            setFields(newFields);
        }}
    />
)`;

export const handleSelfFrom = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

type ValidateStatus = Parameters<typeof FieldForm.Item>[0]['validateStatus'];
const [number, setNumber] = React.useState<{
        value: number;
        validateStatus?: ValidateStatus;
        errorMsg?: string | null;
    }>({ value: 11 });
const validatePrimeNumber = (number: number)=> {
    if (number === 11) {
        return {
            validateStatus: 'success',
            errorMsg: null
        };
    }
    return {
        validateStatus: 'error',
        errorMsg: '8-12之间的质数是11!'
    };
};

const onNumberChange = (e) => {
    const newNumber = Number(e.target.value || '0');
    setNumber({
      ...validatePrimeNumber(newNumber as number),
      value: newNumber as number,
    });
};

return (           
    <FieldForm>
        <FieldForm.Item
            label="8-12之间的质数"
            validateStatus={number.validateStatus}
            helperText={number.errorMsg}
        >
            <TextField
                value={number.value}
                onChange={onNumberChange}
            />
        </FieldForm.Item>
    </FieldForm>
)`;
