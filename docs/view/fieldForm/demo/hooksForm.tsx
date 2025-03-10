export const useFormInstanceForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from "@para-ui/core/TextField";
import Button from '@para-ui/core/Button';

const [fieldForm] = FieldForm.useForm();

const Sub = () => {
    const form = FieldForm.useFormInstance();

    return (
        <Button
            onClick={() => {
                form.setFieldsValue({ name: 'change-name' });
            }}
        >
            提交
        </Button>
    );
};

return (
    <FieldForm
        form={fieldForm}
        initialValues={{ name: 'test' }}
    >
        <FieldForm.Item
            name="name"
            label="Name"
        >
            <TextField />
        </FieldForm.Item>
        <Sub />
    </FieldForm>
)`;

export const watchForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

const [fieldForm] = FieldForm.useForm();

const nameValue = FieldForm.useWatch('name', fieldForm);
const customValue = FieldForm.useWatch(values => values, fieldForm);

return (
    <>
        <FieldForm
            form={fieldForm}
            layout="vertical"
        >
            <FieldForm.Item
                name="name"
                label="姓名"
            >
                <TextField />
            </FieldForm.Item>
            <FieldForm.Item
                name="age"
                label="年龄"
            >
                <TextField />
            </FieldForm.Item>
        </FieldForm>

        <div>
            <p>姓名 Value: {nameValue}</p>
            <p>全部 Value: {JSON.stringify(customValue)}</p>
        </div>
    </>
)`;

export const useWatchPreserveForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from "@para-ui/core/TextField";
import Button from '@para-ui/core/Button';

const [fieldForm] = FieldForm.useForm();

const age = FieldForm.useWatch('age', { form: fieldForm, preserve: true });
console.log('年龄', age);

 return (
    <>
        <FieldForm form={fieldForm}>
            <FieldForm.Item
                name="name"
                label="姓名"
            >
                <TextField />
            </FieldForm.Item>
        </FieldForm>
        <Button onClick={() => fieldForm.setFieldValue('age', 2)}>Update</Button>
    </>
);`;

export const useStatusForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from "@para-ui/core/TextField";

const [fieldForm] = FieldForm.useForm();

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
            className={\`custom-input-\${status}\`}
            placeholder={(errors.length && errors[0]) || ''}
        />
    );
};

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
);`;
