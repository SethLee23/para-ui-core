export default `
import Checkbox from '@para-ui/core/Checkbox';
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
import DatePicker from '@para-ui/core/DatePicker';
import TimePicker from "@para-ui/core/TimePicker";
import ComboSelect from '@para-ui/core/ComboSelect';
import Transfer,{IItemDataProps} from "@para-ui/icons/Transfer";
import Cascader from '@para-ui/core/Cascader';
import Switch from '@para-ui/core/Switch';
import Slider from '@para-ui/core/Slider';
import Upload from '@para-ui/core/Upload';
import SketchPicker from "@para-ui/core/ColorPicker";
import Search from '@para-ui/core/Search';

const [componentDisabled, setComponentDisabled] = React.useState<boolean>(true);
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

return (
    <>
        <Checkbox label="Form disabled" checked={componentDisabled} onChange={(e) => setComponentDisabled(e.target.checked)}/>
        <FieldForm name="disable-form" disabled={componentDisabled}>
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
            <FieldForm.Item label="TextEditor">
                <TextEditor />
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
            <FieldForm.Item label="Selector">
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
            <FieldForm.Item label="SelectorPicker">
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
            <FieldForm.Item label="SelectInput">
                <SelectInput />
            </FieldForm.Item>
            <FieldForm.Item label="RangeInput">
                <RangeInput />
            </FieldForm.Item>
            <FieldForm.Item label="DynamicMultiBox">
                <DynamicMultiBox />
            </FieldForm.Item>
            <FieldForm.Item label="DatePicker">
                <DatePicker />
            </FieldForm.Item>
            <FieldForm.Item label="TimePicker">
                <TimePicker />
            </FieldForm.Item>
            <FieldForm.Item label="ComboSelect">
                <ComboSelect />
            </FieldForm.Item>
            <FieldForm.Item label="Transfer">
                <Transfer data={data} />
            </FieldForm.Item>
            <FieldForm.Item label="Cascader">
                <Cascader />
            </FieldForm.Item>
            <FieldForm.Item label="Switch">
                <Switch />
            </FieldForm.Item>
            <FieldForm.Item label="Slider">
                <Slider />
            </FieldForm.Item>
            <FieldForm.Item label="Upload" valuePropName="fileList">
                 <Upload
                    action={'https://www.mocky.io/v2/5cc8019d300000980a055e76'}
                    maxCount={3}
                >
                    上传文件
                </Upload>
            </FieldForm.Item>
            <FieldForm.Item label="SketchPicker">
            </FieldForm.Item>
            <FieldForm.Item label="Search">
                <Search />
            </FieldForm.Item>
        </FieldForm>
    </>
)`;
