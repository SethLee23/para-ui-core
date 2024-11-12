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
        labelWidth="220"
    >
        <FieldForm.Item
            label="标题继承form左对齐，标题宽度继承form220px"
            name="layout"
            labelProps={{tooltip: 'tooltip'}}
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
            label="标题继承form左对齐，标题宽度继承form220px"
            name="fieldA"
            rules={[{ required: true }]}
        >
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item
            label="标题右对齐，标题宽度为100px"
            labelAlign="right"
            name="fieldB"
            labelWidth="100"
        >
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item
            label="标题继承form左对齐，标题宽度继承form220px"
            name="fieldC"
        >
            <TextField placeholder={'请输入'} />
        </FieldForm.Item>
        <FieldForm.Item
            label=" "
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
        labelWidth="100px"
    >
        <FieldForm.Item
            label="horizontal无超出省略horizontal无超出省略horizontal无超出省略horizontal无超出省略horizontal无超出省略horizontal无超出省略"
            name="horizontal"
            rules={[{ required: true }]}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            label={<AutoTipsMultiline line={2}>horizontal超出省略horizontal超出省略horizontal超出省略horizontal超出省略</AutoTipsMultiline>}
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
