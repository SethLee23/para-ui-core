/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicSingleBox = `
import SingleBox from '@para-ui/core/SingleBox';

const [val, setVal] = useState<any>([])

const change = (str: any) => {
    console.log(str)
    setVal(str)
}

<SingleBox
    label={'单值框'}
    value={val}
    onChange={change}
/>
<SingleBox
    label={'单值框'}
    disabled={true}
/>
<SingleBox
    label={'单值框'}
    disabled={true}
    value={['para']}
/>
<SingleBox
    label={'单值框'}
    required={true}
/>
<SingleBox
    label={'单值框'}
    helperText={'请输入'}
/>
<SingleBox
    label={'单值框(指定错误)'}
    helperText={['请输入']}
    defaultValue={['']}
/>
<SingleBox
    label={'单值框'}
    labelTooltip={{tooltip: '帮助提示'}}
/>
<SingleBox
    label={'单值框'}
    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
/>
`;

export const sizeSingleBox = `
import SingleBox from '@para-ui/core/SingleBox';

<SingleBox
    label={'单值框'}
    size={"large"}
/>
<SingleBox
    label={'单值框'}
    size={"medium"}
/>
<SingleBox
    label={'单值框'}
    size={"small"}
/>
`;

export const selectSingleBox = `
import SingleBox from '@para-ui/core/SingleBox';

const [val, setVal] = useState<any>([])

const arr: any = ['嘻嘻', '2', '哈哈', '派拉软件', '123', '1123123'];

const change = (str: any) => {
    console.log(str)
    setVal(str)
}

const fetchSuggestions = (val: string, cb: any) => {
    console.log(val, 'fetchSuggestions')
    const data: any[] = [];
    for (let i = 0, l = arr.length; i < l; i++) {
        const item = arr[i];
        if (item.indexOf(val) !== -1) data.push(item);
    }
    cb(data);
}

<SingleBox
    label={'单值框'}
    value={val}
    onChange={change}
    fetchSuggestions={fetchSuggestions}
/>
`;
