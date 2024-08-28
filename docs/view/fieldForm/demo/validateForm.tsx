export const warningOnlyFrom = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

return (
    <FieldForm
        onFinish={(values: any) => console.log('Submit success!', values)}
        onFinishFailed={() => {
            console.log('Submit failed!');
        }}
        autoComplete="off"
    >
        <FieldForm.Item
            name="url"
            label="URL"
            rules={[{ required: true }, { type: 'url', warningOnly: true }, { type: 'string', min: 6 }]}
        >
            <TextField />
        </FieldForm.Item>
        <Button type="submit">提交</Button>
    </FieldForm>
)`;

export const validateTriggerForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

return (
    <FieldForm
        onFinish={() => {
            console.log('Submit success!');
        }}
        onFinishFailed={() => {
            console.log('Submit failed!');
        }}
        autoComplete="off"
    >
        <FieldForm.Item
            label="Field A"
            name="field_a"
            validateTrigger="onBlur"
            rules={[{ max: 3 }]}
        >
            <TextField placeholder="失焦时校验" />
        </FieldForm.Item>
        <FieldForm.Item
            label="Field B"
            name="field_b"
            validateDebounce={1000}
            rules={[{ max: 3 }]}
        >
            <TextField placeholder="1s后校验" />
        </FieldForm.Item>
        <FieldForm.Item
            label="Field C"
            name="field_c"
            validateFirst
            rules={[{ max: 6 }, { max: 3, message: '继续输入超过6个字符' }]}
        >
            <TextField placeholder="逐个校验" />
        </FieldForm.Item>
        <Button type="submit">提交</Button>
    </FieldForm>
)`;

export const validateOnlyForm = `
import FieldForm from '@para-ui/core/FieldForm';
import type { FormInstance } from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

interface SubmitButtonProps {
    fieldForm: FormInstance;
}
const SubmitButton: React.FC<React.PropsWithChildren<SubmitButtonProps>> = ({ fieldForm, children }) => {
    const [submittable, setSubmittable] = React.useState<boolean>(false);

    const values = FieldForm.useWatch([], fieldForm);

    React.useEffect(() => {
        fieldForm
            .validateFields({ validateOnly: true })
            .then(() => setSubmittable(true))
            .catch(() => setSubmittable(false));
    }, [fieldForm, values]);

    return (
        <Button
            type="submit"
            disabled={!submittable}
        >
            {children}
        </Button>
    );
};


const [fieldForm] = FieldForm.useForm();

return (
    <FieldForm
        form={fieldForm}
        name="validateOnly"
        layout="vertical"
        autoComplete="off"
    >
        <FieldForm.Item
            name="name"
            label="Name"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            name="age"
            label="Age"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item>
            <SubmitButton fieldForm={fieldForm}>提交</SubmitButton>
        </FieldForm.Item>
    </FieldForm>
);`;


