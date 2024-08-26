export default `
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

const [fieldForm] = FieldForm.useForm();
const data: any = [{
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
}];

const addressOptions = [
    {
      label: "福建",
      value: "fj",
      children: [
        {
          label: "福州",
          value: "fuzhou",
          children: [
            {
              label: "马尾",
              value: "mawei",
            },
          ],
        },
        {
          label: "泉州",
          value: "quanzhou",
        },
      ],
    },
    {
      label: "浙江",
      value: "zj",
      children: [
        {
          label: "杭州",
          value: "hangzhou",
          children: [
            {
              label: "余杭",
              value: "yuhang",
            },
          ],
        },
      ],
    },
    {
      label: "北京",
      value: "bj",
      children: [
        {
          label: "朝阳区",
          value: "chaoyang",
        },
        {
          label: "海淀区",
          value: "haidian",
          disabled: true,
        },
      ],
    },
];

const tableProps: TableProps = {
    headData: [
        {
            name: 'name',
            label: '名称',
            selected: true
        },
        {
            name: 'sex',
            label: '性别',
            selected: true,
            filter: true,
            enums: [
                {
                    displayName: '男',
                    value: 1
                },
                {
                    displayName: '女',
                    value: 0
                }
            ]
        },
        {
            name: 'address',
            label: '地址',
            selected: true,
        }
    ]
};
const selectList = [
    {label: '编码', value: 'code'},
    {label: '备注', value: 'remark'},
    {label: '中文', value: 'chinese'},
    {label: '英文', value: 'english'},
    {label: '名字', value: 'username'},
    {label: '年龄', value: 'age'},
    {label: '电话', value: 'phone'},
    {
        label: '邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱',
        value: 'email'
    },
]
const [config, setConfig] = React.useState<IConfig[]>([
    {
        name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
        isDisabled: (rowIndex: number, name: string, valueList: IValueList) => {
            let rowValue = valueList && valueList[rowIndex] && valueList[rowIndex][name];
            let values: string[] = ['code', 'remark', 'chinese', 'english']
            return name === 'iamProperty' && values.includes(rowValue);
        },
        labelProps: {
            tooltip: '123'
        }
    },
    {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
]);

const onDynamicMultiBoxChange = (valueList: IValueList[]) => {
    fieldForm.setFieldsValue({
        DynamicMultiBox: valueList,
    });
}

const transferData: IItemDataProps[] =  Array.from({ length: 10}, (_, index) => ({
    name: String(index),
    key: index,
    disabled: index === 1,
}));


return (
    <FieldForm
        form={fieldForm}
        name="basic"
        onFinish={values => { console.log('Finish:basic', values); }}
        onValuesChange={values => { console.log('Change:basic', values); }}
        initialValues={{ DynamicMultiBox: [
            { id: '1',iamProperty: 'code', tableProperty: 'code' },
            { id: '2',iamProperty: 'remark', tableProperty: 'remark' },
            { id: '3',iamProperty: 'chinese', tableProperty: 'chinese' },
            { id: '4',iamProperty: 'english', tableProperty: 'english' },
            { id: '5',iamProperty: 'username', tableProperty: 'username' },
            { id: '6',iamProperty: 'age', tableProperty: 'age' },
            { id: '7',iamProperty: 'phone', tableProperty: 'phone' },
            { id: '8',iamProperty: 'email', tableProperty: 'email' },
        ]}}
    >
        <FieldForm.Item label="Checkbox" name="Checkbox" valuePropName="checked">
            <CheckboxGroup list={[ {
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
            }]} />
        </FieldForm.Item>
        <FieldForm.Item label="Radio" name="Radio">
            <RadioGroup list={[{
                label: 'apple',
                name: 'apple'
            },{
                label: 'pear',
                name: 'pear'
            }]}/>
        </FieldForm.Item>
        <FieldForm.Item label="TextField" name="TextField">
            <TextField />
        </FieldForm.Item>
        <FieldForm.Item label="TextEditor" name="TextEditor">
            <TextEditor />
        </FieldForm.Item>
        <FieldForm.Item label="Select" name="Select">
            <Select list={[{
                label: 'apple',
                value: 'apple'
            },{
                label: 'pear',
                value: 'pear'
            }]} />
        </FieldForm.Item>
        <FieldForm.Item label="InputLang" name="InputLang">
            <InputLang />
        </FieldForm.Item>
        <FieldForm.Item label="Selector" name="Selector">
            <Selector
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                selectMode={"check"}
                data={data}
                showbreadcrumbsHead={false}
            />
        </FieldForm.Item>
        <FieldForm.Item label="SelectorPicker" name="SelectorPicker">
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
        <FieldForm.Item label="SelectInput" name="SelectInput">
            <SelectInput multiple={true} showSelect={false}/>
        </FieldForm.Item>
        <FieldForm.Item label="RangeInput" name="RangeInput">
            <RangeInput />
        </FieldForm.Item>
        <FieldForm.Item label="DynamicMultiBox" name="DynamicMultiBox" valuePropName="valueList">
            <DynamicMultiBox
                config={config}
                // valueList={valueArr}
                onAdd={onDynamicMultiBoxChange}
                onDelete={onDynamicMultiBoxChange}
                // errors={errors}
                icon={<div className={'arrow-right'}> == </div>}
                isSort={true}
                onSort={onDynamicMultiBoxChange}
                // checkedValue={[]}
            />
        </FieldForm.Item>
        <FieldForm.Item label="DatePicker" name="DatePicker">
            <DatePicker />
        </FieldForm.Item>
        <FieldForm.Item label="TimePicker" name="TimePicker">
            <TimePicker />
        </FieldForm.Item>
        <FieldForm.Item label="ComboSelect" name="ComboSelect">
            <ComboSelect
                mode={'table'}
                ctx={'demo'}
                url={'/list/all'}
                TableProps={tableProps}
                showSearch={true}
                replaceFields={{key: 'key', title: 'name'}}
                paramsCallback={(params: any) => {
                    params.keyword = params.searchKey || '';
                    delete params.searchKey;
                    return params;
                }}
            />
        </FieldForm.Item>
        <FieldForm.Item label="Transfer" name="Transfer">
            <Transfer data={transferData} />
        </FieldForm.Item>
        <FieldForm.Item label="Cascader" name="Cascader">
            <Cascader options={addressOptions} />
        </FieldForm.Item>
        <FieldForm.Item label="Switch" name="Switch">
            <Switch />
        </FieldForm.Item>
        <FieldForm.Item label="Slider" name="Slider">
            <Slider />
        </FieldForm.Item>
        <FieldForm.Item label="Upload" name="Upload" valuePropName="fileList">
            <Upload
                action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                maxCount={3}
            >
                上传文件
            </Upload>
        </FieldForm.Item>
        <FieldForm.Item label="SketchPicker" name="SketchPicker">
        </FieldForm.Item>
        <FieldForm.Item label="Search" name="Search">
            <Search />
        </FieldForm.Item>
        <Button type="submit">提交</Button>
    </FieldForm>
)`;
