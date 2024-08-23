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
    <FieldForm
        name="basic"
        onFinish={values => { console.log('Finish:basic', values); }}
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
)`;

export const layoutForm = `
import RadioGroup from '@para-ui/core/RadioGroup';
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

const [formLayout, setFormLayout] = React.useState<"horizontal"| "vertical">('horizontal');

const onFormLayoutChange = ({layout}) => {
    if(layout) {
        setFormLayout(layout);
    }
};

return (
    <FieldForm
        name="field-form-layout"
        layout={formLayout}
        labelAlign="left"
        initialValues={{ layout: formLayout }}
        onValuesChange={onFormLayoutChange}
        onFinish={values => { console.log('Finish:layoutForm', values); }}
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
        <FieldForm.Item label="Field A" name="fieldA">
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item label="Field B" labelAlign="right" name="fieldB">
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item label="Field C" colon={false} name="fieldC">
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item label=" " colon={false}>
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;

export const multipleLayout = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';

return (
    <FieldForm name="layout-multiple-horizontal" layout="horizontal">
        <FieldForm.Item label="horizontal" name="horizontal" rules={[{ required: true }]}>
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
        <FieldForm.Item layout="horizontal" label="horizontal" name="horizontal" rules={[{ required: true }]}>
            <TextField />
        </FieldForm.Item>
    </FieldForm>
)`;

export const disableForm = `
import Checkbox from '@para-ui/core/Checkbox';
import FieldForm from '@para-ui/core/FieldForm';
import RadioGroup from '@para-ui/core/RadioGroup';
import TextField from '@para-ui/core/TextField';
import Select from '@para-ui/core/Select';
import InputLang from "@para-ui/core/InputLang";

const [componentDisabled, setComponentDisabled] = React.useState<boolean>(true);

return (
    <>
        <Checkbox label="Form disabled" checked={componentDisabled} onChange={(e) => setComponentDisabled(e.target.checked)}/>
        <FieldForm name="disable-form" disabled={componentDisabled}>
            <FieldForm.Item label="Checkbox" name="disabled" valuePropName="checked">
                <Checkbox label="Checkbox" />
            </FieldForm.Item>
            <FieldForm.Item label="Radio">
                 <RadioGroup list={[{
                    label: 'apple',
                    name: 'apple'
                },{
                    label: 'pear',
                    name: 'pear'
                }]}/>
            </FieldForm.Item>
            <FieldForm.Item label="TextField">
                <TextField />
            </FieldForm.Item>
            <FieldForm.Item label="Select">
                <Select list={[{
                    label: 'apple',
                    name: 'apple'
                },{
                    label: 'pear',
                    name: 'pear'
                }]} />
            </FieldForm.Item>
            <FieldForm.Item label="InputLang">
                 <InputLang />
            </FieldForm.Item>
        </FieldForm>
    </>
)`;
