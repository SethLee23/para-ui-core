/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicInputLang = `
import InputLang from '@para-ui/core/InputLang';

<InputLang
    label={'国际化'}
/>
<InputLang
    label={'国际化'}
    required={true}
/>
<InputLang
    label={'国际化'}
    disabled={true}
/>
<InputLang
    label={'国际化'}
    error={true}
    helperText={'请输入'}
/>
<InputLang
    label={'国际化'}
    labelTooltip={{tooltip: '帮助提示'}}
/>
<InputLang
    label={'国际化'}
    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
/>
`;

export const sizeInputLang = `
import InputLang from '@para-ui/core/InputLang';

<InputLang
    label={'国际化(大)'}
    size={"large"}
/>
<InputLang
    label={'国际化(中)'}
    size={"medium"}
/>
<InputLang
    label={'国际化(小)'}
    size={"small"}
/>
`;

export const customInputLang = `
import InputLang from '@para-ui/core/InputLang';
const [val, setValue] = useState<any>({zh: '输入框'})

const change = (val: any) => {
    setValue(val)
}

<InputLang
    value={val}
    label={'国际化'}
    langList={['zh', 'en', 'fr']}
    onChange={change}
/>
`;
