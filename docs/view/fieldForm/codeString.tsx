/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 源码字符串
 */
export const basicForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

const [value, setValue] = React.useState('');
const [form] = FieldForm.useForm();
const handleSubmit = () => {
    console.log('Finish:', form.getFieldsValue());
}

return(
    <>
        <div className="para-form-demo-context">
            <FieldForm name="basic">
                <FieldForm.Item
                    name="name"
                    label="姓名"
                    rules={[{ 
                        required: true,
                        message: 'Please input your username!' 
                    }]}
                >
                    <TextField />
                </FieldForm.Item>
                <Button onClick={handleSubmit}>提交</Button>
            </FieldForm>
        </div>
    </>
)
`;
