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
    error={true}
    helperText={'请输入'}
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
