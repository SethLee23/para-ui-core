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
    error={true}
    helperText={'请输入'}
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

const fetchSuggestionsKey = (val:string, cb:any) => {
    console.log(val, 'fetchSuggestionsKey')
    cb(['1', '2', '3'])
}


const fetchSuggestionsValue = (val:string, cb:any) => {
    console.log(val, 'fetchSuggestionsValue')
    cb(['4', '5', '6'])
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
