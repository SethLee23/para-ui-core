/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicMultiBox = `
import MultiBox from '@para-ui/core/MultiBox';

const [val, setVal] = useState<any>([])

const change = (str: any) => {
    console.log(str)
    setVal(str)
}

<MultiBox
    label={'多值框'}
    value={val}
    onChange={change}
/>
<MultiBox
    label={'多值框'}
    disabled={true}
/>
<MultiBox
    label={'多值框'}
    disabled={true}
    value={[{label: '姓名', value: 'lin'}]}
/>
<MultiBox
    label={'多值框'}
    required={true}
/>
<MultiBox
    label={'多值框'}
    helperText={'请输入'}
/>
<MultiBox
    label={'多值框(指定错误)'}
    helperText={[{label: '请输入', value: '请输入'}, {label: '请输入'}]}
    defaultValue={[{label: '123', value: '123'}]}
/>
<MultiBox
    label={'多值框'}
    labelTooltip={{tooltip: '帮助提示'}}
/>
<MultiBox
    label={'多值框'}
    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
/>
`;

export const sizeMultiBox = `
import MultiBox from '@para-ui/core/MultiBox';

<MultiBox
    label={'多值框'}
    size={"large"}
/>
<MultiBox
    label={'多值框'}
    size={"medium"}
/>
<MultiBox
    label={'多值框'}
    size={"small"}
/>
`;

export const selectMultiBox = `
import MultiBox from '@para-ui/core/MultiBox';
const [val, setVal] = useState<any>([])

const arr: any = ['嘻嘻', '2', '哈哈', '派拉软件', '123', '1123123'];

const fetchSuggestionsKey = (val:string, cb:any) => {
    console.log(val, 'fetchSuggestionsKey')
    const data: any[] = [];
    for (let i = 0, l = arr.length; i < l; i++) {
        const item = arr[i];
        if (item.indexOf(val) !== -1) data.push(item);
    }
    cb(data);
}

const fetchSuggestionsValue = (val:string, cb:any) => {
    console.log(val, 'fetchSuggestionsValue')
    const data: any[] = [];
    for (let i = 0, l = arr.length; i < l; i++) {
        const item = arr[i];
        if (item.indexOf(val) !== -1) data.push(item);
    }
    cb(data);
}

const change = (str: any) => {
    console.log(str)
    setVal(str)
}

<MultiBox
    label={'多值框'}
    value={val}
    onChange={change}
    fetchSuggestionsKey={fetchSuggestionsKey}
    fetchSuggestionsValue={fetchSuggestionsValue}
/>
`;
