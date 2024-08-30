export const layoutForm = `
import RadioGroup from '@para-ui/core/RadioGroup';
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

type LayoutType = Parameters<typeof FieldForm>[0]['layout'];
const [formLayout, setFormLayout] = React.useState<'horizontal' | 'vertical'>('horizontal');

const onFormLayoutChange = ({ layout }: { layout: LayoutType }) => {
    if (layout) {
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
        onFinish={values => {
            console.log('Finish:layoutForm', values);
        }}
    >
        <FieldForm.Item
            label="Form Layout"
            name="layout"
            labelProps={{tooltip: 'tooltip',labelSign:'labelSign'}}
        >
            <RadioGroup
                list={[
                    {
                        label: 'vertical',
                        name: 'vertical'
                    },
                    {
                        label: 'horizontal',
                        name: 'horizontal'
                    }
                ]}
            />
        </FieldForm.Item>
        <FieldForm.Item
            label="Field A"
            name="fieldA"
        >
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item
            label="Field B"
            labelAlign="right"
            name="fieldB"
        >
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item
            label="Field C"
            colon={false}
            name="fieldC"
        >
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item
            label=" "
            colon={false}
        >
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;

export const multipleLayout = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

return (
    <FieldForm
        name="multiple-layout"
        layout="horizontal"
    >
        <FieldForm.Item
            label="horizontal"
            name="horizontal"
            rules={[{ required: true }]}
        >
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
        <FieldForm.Item
            layout="horizontal"
            label="horizontal-item"
            name="horizontal-item"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
        <Button type="submit">提交</Button>
    </FieldForm>
)`;

export const labelWrapFrom = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import AutoTips from '@para-ui/core/AutoTips';

return (
    <FieldForm
        name="label-wrap-from"
        layout="horizontal"
        labelWrap
        labelWidth="100px"
    >
        <FieldForm.Item
            label="不换行不换行不换行不换行"
            name="labelNowrap"
            labelWrap={false}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            label={<AutoTips>不换行不换行不换行不换行</AutoTips>}
            name="labelNowrapAutoTips"
            labelWrap={false}
            labelWidth="80px"
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            label={<AutoTips>不换行不换行不换行不换行</AutoTips>}
            name="labelNowrapAutoTipsRequired"
            labelWrap={false}
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            label="换行换行换行换行换行换行"
            name="labelWrap"
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            label="换行换行换行换行换行换行"
            name="labelWrapRequired"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
    </FieldForm>
)`;
