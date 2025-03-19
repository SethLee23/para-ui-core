export const basicForm = `
import FieldForm from '@para-ui/core/FieldForm';
import TextField from '@para-ui/core/TextField';
import Button from '@para-ui/core/Button';

return (
    <FieldForm
        name="basic"
        initialValues={{ remember: true }}
        onFinish={(values: any) => {
            console.log('Success:', values);
        }}
        onFinishFailed={(values: any) => {
            console.log('Failed:', values);
        }}
        size="small"
    >
        <FieldForm.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
            hideError={true}
            noSpacing={true}
        >
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
        >
            <TextField  type={"password"} autoComplete={'new-password'} />
        </FieldForm.Item>
        <FieldForm.Item
            name="remember"
            valuePropName="checked"
        >
            <Checkbox label="Remember me" />
        </FieldForm.Item>
        <FieldForm.Item>
            <Button type="submit">提交</Button>
        </FieldForm.Item>
    </FieldForm>
)`;

export const allForm = `
import dayjs from 'dayjs';
import Button from '@para-ui/core/Button';
import CheckboxGroup, {CheckboxListProps} from '@para-ui/core/CheckboxGroup';
import FieldForm from '@para-ui/core/FieldForm';
import TextEditor from '@para-ui/core/TextEditor';
import RadioGroup from '@para-ui/core/RadioGroup';
import TextField from '@para-ui/core/TextField';
import Select from '@para-ui/core/Select';
import InputLang from "@para-ui/core/InputLang";
import Selector from '@para-ui/core/Selector';
import SelectorPicker from '@para-ui/core/SelectorPicker';
import SelectInput from '@para-ui/core/SelectInput';
import InputNumber from "@para-ui/core/InputNumber";
import RangeInput from '@para-ui/core/RangeInput';
import DynamicMultiBox from '@para-ui/core/DynamicMultiBox';
import {IConfig, IErrors, IValueList} from "@para-ui/core/DynamicMultiBox/interface";
import ArrowRight from "@para-ui/icons/ArrowRight";
import DatePicker from '@para-ui/core/DatePicker';
import TimePicker from "@para-ui/core/TimePicker";
import ComboSelect from '@para-ui/core/ComboSelect';
import {TableProps, SelectedOptions} from '@para-ui/core/ComboSelect/interface';
import Transfer,{IItemDataProps} from "@para-ui/icons/Transfer";
import Cascader from '@para-ui/core/Cascader';
import Switch from '@para-ui/core/Switch';
import Slider from '@para-ui/core/Slider';
import Upload from '@para-ui/core/Upload';
import SketchPicker from "@para-ui/core/ColorPicker";
import Search from '@para-ui/core/Search';

const data: any = [
    {
        label: '选项内容一',
        key: '1-1',
        info: '11',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org',
        name: 'org1'
    },
    {
        label: '选项内容一下下级一',
        key: '1-1-1-1',
        info: '1111',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org',
        name: 'org2'
    }
];
const selectList = [
    { label: '编码', value: 'code' },
    { label: '备注', value: 'remark' },
    { label: '中文', value: 'chinese' },
    { label: '英文', value: 'english' },
    { label: '名字', value: 'username' },
    { label: '年龄', value: 'age' },
    { label: '电话', value: 'phone' },
    {
        label: '邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱',
        value: 'email'
    }
];
const getTableData = () => {
    const data = [];
    for (let i = 0; i < 10; i++) {
        data.push({ title: \`para-ui-\${i}\`, address: '上海', key: i + '' });
    }
    return data;
};
const tableProps: TableProps = {
    headData: [
        {
            name: 'title',
            label: '名称',
            selected: true
        },
        {
            name: 'address',
            label: '地址',
            selected: true
        }
    ],
    data: getTableData()
};
const transferData: IItemDataProps[] = [];
for (let i = 0; i < 18; i++) {
    transferData.push({
        key: i.toString(),
        name: \`content\${i}\`,
        disabled: i === 1
    });
}

const addressOptions = [
    {
        label: '福建',
        value: 'fj',
        children: [
            {
                label: '福州',
                value: 'fuzhou',
                children: [
                    {
                        label: '马尾',
                        value: 'mawei'
                    }
                ]
            },
            {
                label: '泉州',
                value: 'quanzhou'
            }
        ]
    },
    {
        label: '浙江',
        value: 'zj',
        children: [
            {
                label: '杭州',
                value: 'hangzhou',
                children: [
                    {
                        label: '余杭',
                        value: 'yuhang'
                    }
                ]
            }
        ]
    },
    {
        label: '北京',
        value: 'bj',
        children: [
            {
                label: '朝阳区',
                value: 'chaoyang'
            },
            {
                label: '海淀区',
                value: 'haidian',
                disabled: true
            }
        ]
    }
];

const [fieldForm] = FieldForm.useForm();
const [componentDisabled, setComponentDisabled] = React.useState<boolean>(false);
const [size, setSize] = React.useState<"small" | "medium" | "large">('medium');
const [config, setConfig] = React.useState<IConfig[]>([
    {
        name: 'iamProperty',
        inputType: 'Select',
        isFixed: true,
        label: 'IAM系统内属性',
        list: selectList,
        isDisabled: (rowIndex: number, name: string, valueList?: IValueList) => {
            let rowValue = valueList && valueList[rowIndex] && valueList[rowIndex][name];
            let values: string[] = ['code', 'remark', 'chinese', 'english'];
            return name === 'iamProperty' && values.includes(rowValue);
        },
        labelProps: {
            tooltip: '123'
        }
    },
    { name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList }
]);

const onDynamicMultiBoxChange = (valueList: IValueList[]) => {
    fieldForm.setFieldsValue({
        DynamicMultiBox: valueList
    });
};

return (
    <>
        <section className="control-form">
            <Checkbox
                label="禁用"
                checked={componentDisabled}
                onChange={e => setComponentDisabled(e.target.checked)}
            />
            <RadioGroup
                style={{marginTop: 20}}
                value={size}
                label="表单大小"
                list={[
                    {
                        label: 'small',
                        name: 'small'
                    },
                    {
                        label: 'medium',
                        name: 'medium'
                    },
                    {
                        label: 'large',
                        name: 'large'
                    }
                ]}
                onChange={(value: 'small' | 'medium' | 'large') => {
                    setSize(value);
                }}
            />
        </section>
        <FieldForm
            form={fieldForm}
            name="all"
            disabled={componentDisabled}
            size={size}
            onFinish={fieldsValue => {
                const dateValue = fieldsValue['DatePicker'];
                const timeValue = fieldsValue['TimePicker'];
                const values = {
                    ...fieldsValue,
                    DatePicker: dateValue.format('YYYY-MM-DD'),
                    TimePicker: timeValue.format('HH:mm:ss')
                };
                console.log('Received values of form: ', values);
            }}
            onValuesChange={values => {
                console.log('Change:basic', values);
            }}
            initialValues={{
                Checkbox: ['1', '2'],
                Radio: 'apple',
                TextField: 'TextField',
                // TextEditor: '<p>TextEditor</p>',
                InputLang: { zh: '中文', en: 'English' },
                Selector: [
                    {
                        key: '1-1'
                    }
                ],
                SelectorPicker: [
                    {
                        key: '1-1'
                    }
                ],
                SelectInput: ['test111', 'test222'],
                RangeInput: [11, 22],
                DynamicMultiBox: [
                    { id: '1', iamProperty: 'code', tableProperty: 'code' },
                    { id: '2', iamProperty: 'remark', tableProperty: 'remark' },
                    { id: '3', iamProperty: 'chinese', tableProperty: 'chinese' },
                    { id: '4', iamProperty: 'english', tableProperty: 'english' },
                    { id: '5', iamProperty: 'username', tableProperty: 'username' },
                    { id: '6', iamProperty: 'age', tableProperty: 'age' },
                    { id: '7', iamProperty: 'phone', tableProperty: 'phone' },
                    { id: '8', iamProperty: 'email', tableProperty: 'email' }
                ],
                DatePicker: dayjs(),
                TimePicker:  dayjs(),
                ComboSelect: [{ key: '0', label: 'para-ui-0' }],
                Transfer: ['3', '6'],
                Cascader: ['fj', 'quanzhou'],
                Switch: true,
                Slider: 18,
                Upload: [
                    {
                        uid: '1',
                        name: 'xxx.png',
                        type: 'image/png'
                    },
                    {
                        uid: '2',
                        name: 'yyy.png'
                    },
                    {
                        uid: '3',
                        name: 'zzz.png'
                    }
                ],
                Search: '搜索'
            }}
        >
            <FieldForm.Item
                label="复选框"
                name="Checkbox"
            >
                <CheckboxGroup
                    list={[
                        {
                            label: '选项1',
                            name: '1'
                        },
                        {
                            label: '选项2',
                            name: '2'
                        },
                        {
                            label: '选项3',
                            name: '3'
                        }
                    ]}
                />
            </FieldForm.Item>
            <FieldForm.Item
                label="单选框"
                name="Radio"
            >
                <RadioGroup
                    list={[
                        {
                            label: '苹果',
                            name: 'apple'
                        },
                        {
                            label: '梨子',
                            name: 'pear'
                        }
                    ]}
                />
            </FieldForm.Item>
            <FieldForm.Item
                label="输入框"
                name="TextField"
                size={size}
            >
                <TextField />
            </FieldForm.Item>
            <FieldForm.Item
                label="富文本编辑器"
                name="TextEditor"
                rules={[{ required: true, message: 'Please enter!' }]}
            >
                <TextEditor server={'/api/xxxx'} />
            </FieldForm.Item>
            <FieldForm.Item
                label="下拉框"
                name="Select"
                rules={[{ required: true, message: 'Please select your country!' }]}
            >
                <Select
                    list={[
                        {
                            label: 'China',
                            value: 'china'
                        },
                        {
                            label: 'U.S.A',
                            value: 'usa'
                        }
                    ]}
                />
            </FieldForm.Item>
            <FieldForm.Item
                label="国际化输入框"
                name="InputLang"
            >
                <InputLang />
            </FieldForm.Item>
            <FieldForm.Item
                label="选择器"
                name="Selector"
            >
                <Selector
                    fieldConfig={{
                        img: 'img',
                        subTitle: 'subTitle',
                        tag: 'tag'
                    }}
                    selectMode={'check'}
                    data={data}
                    showbreadcrumbsHead={false}
                />
            </FieldForm.Item>
            <FieldForm.Item
                label="下拉选择器"
                name="SelectorPicker"
            >
                <SelectorPicker
                    selectorProps={{
                        data,
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            </FieldForm.Item>
            <FieldForm.Item
                label="下拉输入"
                name="SelectInput"
            >
                <SelectInput
                    multiple={true}
                    showSelect={false}
                />
            </FieldForm.Item>
            <FieldForm.Item label="数字输入框" className="input-number">
                <FieldForm.Item name="InputNumber" noStyle>
                    <InputNumber min={1} max={10} />
                </FieldForm.Item>
                <span className="ant-form-text" style={{ marginLeft: 8, lineHeight: '32px'}}>
                    machines
                </span>
            </FieldForm.Item>
            <FieldForm.Item
                label="范围输入框"
                name="RangeInput"
            >
                <RangeInput />
            </FieldForm.Item>
            <FieldForm.Item
                label="动态多值框"
                name="DynamicMultiBox"
                valuePropName="valueList"
            >
                <DynamicMultiBox
                    config={config}
                    onAdd={onDynamicMultiBoxChange}
                    onDelete={onDynamicMultiBoxChange}
                    // errors={errors}
                    icon={
                        <div className={'arrow-right'}>
                            <ArrowRight />
                        </div>
                    }
                    isSort={true}
                    onSort={onDynamicMultiBoxChange}
                    // checkedValue={[]}
                />
            </FieldForm.Item>
            <FieldForm.Item
                label="日期选择框"
                name="DatePicker"
                rules={[{ type: 'object' as const, required: true, message: 'Please select time!' }]}
            >
                <DatePicker format={'YYYY-MM-DD'} />
            </FieldForm.Item>
            <FieldForm.Item
                label="时间选择框"
                name="TimePicker"
            >
                <TimePicker />
            </FieldForm.Item>
            <FieldForm.Item
                label="组合选择器"
                name="ComboSelect"
            >
                <ComboSelect
                    mode={'table'}
                    checkable={false}
                    allowClear={true}
                    TableProps={tableProps}
                />
            </FieldForm.Item>
            <FieldForm.Item
                label="穿梭框"
                name="Transfer"
            >
                <Transfer data={transferData} />
            </FieldForm.Item>
            <FieldForm.Item
                label="级联选择器"
                name="Cascader"
            >
                <Cascader options={addressOptions} />
            </FieldForm.Item>
            <FieldForm.Item
                label="开关"
                name="Switch"
                valuePropName="checked"
            >
                <Switch />
            </FieldForm.Item>
            <FieldForm.Item
                label="滑动输入条"
                name="Slider"
            >
                <Slider />
            </FieldForm.Item>
            <FieldForm.Item
                label="上传"
                name="Upload"
                valuePropName="fileList"
            >
                <Upload action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}>上传文件</Upload>
            </FieldForm.Item>
            <FieldForm.Item
                label="颜色选择器"
                name="SketchPicker"
                valuePropName="color"
            >
                <SketchPicker />
            </FieldForm.Item>
            <FieldForm.Item
                label="搜索框"
                name="Search"
            >
                <Search />
            </FieldForm.Item>
            <Button type="submit">提交</Button>
        </FieldForm>
    </>
)`;
