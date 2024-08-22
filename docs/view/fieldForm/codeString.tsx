/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 源码字符串
 */
export const basicForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';
import Checkbox from '@para-ui/core/Checkbox';

return (
    <div className="para-form-demo-context">
        <FieldForm
            name="basic"
            onFinish={values => { console.log('Finish:111', values); }}
            initialValues={{ remember: true }}
        >
            <FieldForm.Item
                name="name"
                label="姓名"
                rules={[{ 
                    required: true,
                    message: 'Please input your username!Please input your username!Please input your username!Please input your username!Please input your username!Please input your username!' 
                }]}
            >
                <TextField placeholder={'请输入'} />
            </FieldForm.Item>
            <FieldForm.Item
                name="password"
                label="密码"
                rules={[{ required: true, message: 'Please input your password!' }]}
            >
                <TextField
                    placeholder={'请输入'}
                    type={"password"}
                    autoComplete={'new-password'}
                />
            </FieldForm.Item>
            <FieldForm.Item
                name="remember"
                valuePropName="checked"
            >
                <Checkbox label="Remember me"/>
            </FieldForm.Item>
            <Button type="submit">提交</Button>
        </FieldForm>
    </div>
)
`;

export const layoutForm = `
import RadioGroup, {RadioListProps} from '@para-ui/core/RadioGroup';
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

const [formLayout, setFormLayout] = React.useState<"horizontal"| "vertical">('vertical');

const onFormLayoutChange = ({layout}) => {
    setFormLayout(layout);
};

return (
     <div className="para-form-demo-context">
        <FieldForm
            name="field-form-layout"
            layout={formLayout}
            initialValues={{ layout: formLayout }}
            onValuesChange={onFormLayoutChange}
        >
            <FieldForm.Item label="Form Layout" name="layout">
                <RadioGroup list={[{
                    label: 'vertical',
                    name: 'vertical'
                },{
                    label: 'horizontal',
                    name: 'horizontal'
                }]}/>
            </FieldForm.Item>
            <FieldForm.Item label="Field A">
                <TextField placeholder={'请输入'} />
            </FieldForm.Item>
            <FieldForm.Item label="Field B">
                <TextField placeholder={'请输入'} />
            </FieldForm.Item>
        </FieldForm>
     </div>
)`;

export const multipleLayout = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

return (
    <FieldForm name="layout-multiple-horizontal">
        <FieldForm.Item layout="horizontal" label="horizontal" name="horizontal" rules={[{ required: true }]}>
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            layout="vertical"
            label="vertical"
            name="vertical"
            rules={[{ required: true }]}
        >
        <TextField />
      </FieldForm.Item>
    </FieldForm>
)
`;
