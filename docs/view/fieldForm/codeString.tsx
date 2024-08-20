/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 源码字符串
 */
export const basicForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';


return(
    <>
        <div className="para-form-demo-context">
            <FieldForm name="basic" onFinish={values => { console.log('Finish:111', values); }}>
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
                <Button type="submit">提交</Button>
            </FieldForm>
        </div>
    </>
)
`;
