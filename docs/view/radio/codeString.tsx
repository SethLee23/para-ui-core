/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicRadio = `
import Radio from '@para-ui/core/Radio';

return(
    <>
        <Radio label={'默认'} />
        <Radio label={'选中'} checked={true} />
        <Radio label={'禁用'} disabled={true} />
        <Radio label={'选中禁用'} disabled={true} checked={true} />
        <br />
        <br />
        <Radio label={'默认'} labelTooltip={{tooltip: '帮助提示'}} />
        <Radio label={'选中'} checked={true} labelTooltip={{tooltip: '帮助提示'}} />
        <Radio label={'禁用'} disabled={true} labelTooltip={{tooltip: '帮助提示'}} />
        <Radio label={'选中禁用'} disabled={true} checked={true} labelTooltip={{tooltip: '帮助提示'}} />
        <br />
        <br />
        <Radio label={'默认'} labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}} />
        <Radio label={'选中'} checked={true} labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}} />
        <Radio label={'禁用'} disabled={true} labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}} />
        <Radio label={'选中禁用'} disabled={true} checked={true}
            labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}} />
        <br />
        <br />
        <Radio label={'超出换行设置宽度'} style={{width: '100px'}} />
        <Radio label={'超出换行设置宽度'} />
    </>
)
`;

export const basicRadioGroup = `
import RadioGroup, {RadioListProps} from '@para-ui/core/RadioGroup';
import ButtonGroup from '@para-ui/core/ButtonGroup';

const [value, setValue] = useState<any>('1');
const [size, setSize] = useState<any>('large');

const list: RadioListProps[] = [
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
];

const list1: RadioListProps[][] = [
    [
        {
            label: '选项1',
            name: '1',
        },
        {
            label: '选项2',
            name: '2'
        },
        {
            label: '选项3',
            name: '3'
        }
    ],
    [
        {
            label: '选项11',
            name: '11',
        },
        {
            label: '选项21',
            name: '21'
        },
        {
            label: '选项31',
            name: '31'
        }
    ]
];

const clickBtnSize = (item: any) => {
    setSize(item.value)
}

const onChange = (val: any) => {
    setValue(val);
}

return(
    <>
    <div style={{marginBottom: '20px'}}>
    <ButtonGroup
        mode={'text'}
        onClick={clickBtnSize}
        data={[
            {
                text: '小(small)',
                value: 'small'
            },
            {
                text: '中(medium)',
                value: 'medium'
            },
            {
                text: '大(large)',
                value: 'large'
            },
        ]}
    />
</div>

<RadioGroup
    size={size}
    label={'单选框组'}
    list={list}
    onChange={onChange}
    value={value}
/>
<RadioGroup
    size={size}
    required={true}
    label={'单选框组(必填)'}
    list={list}
    onChange={onChange}
    value={value}
/>
<RadioGroup
    size={size}
    label={'单选框组(错误)'}
    error={true}
    helperText={'请选择'}
    list={list}
    onChange={onChange}
    value={value}
/>
<RadioGroup
    row={false}
    size={size}
    label={'单选框组(竖向)'}
    list={list}
    onChange={onChange}
    value={value}
/>
<RadioGroup
    size={size}
    label={'单选框组'}
    list={list}
    onChange={onChange}
    value={value}
    labelTooltip={{
        tooltip: '帮组提示'
    }}
/>
<RadioGroup
    size={size}
    label={'单选框组'}
    list={list}
    onChange={onChange}
    value={value}
    labelTooltip={{
        tooltip: '帮组提示',
        tooltipType: 'line'
    }}
/>
<RadioGroup
    size={size}
    label={'单选框组（多行）'}
    list={list1}
    onChange={onChange}
    value={value}
    itemWidth={'100px'}
/>
    </>
)
`;
