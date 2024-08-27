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
