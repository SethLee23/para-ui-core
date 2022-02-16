/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicTextField = `
import TextField from '@para-ui/core/TextField';

const [val, setValue] = useState<string>('')

const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
}

<TextField
    label={'输入框(不可控)(外标题)'}
    placeholder={'请输入'}
    labelMode={'outside'}
/>
<TextField
    labelMode={'inside'}
    label={'输入框(可控)(内标题)'}
    value={val}
    onChange={changeValue}
/>
`;

export const sizeTextField = `
import TextField from '@para-ui/core/TextField';

<TextField
    label={'输入框'}
    placeholder={'请输入'}
    size={"large"}
/>
<TextField
    label={'输入框'}
    placeholder={'请输入'}
    size={"medium"}
/>
<TextField
    label={'输入框'}
    placeholder={'请输入'}
    size={"small"}
/>
`;

export const addonTextField = `
import TextField from '@para-ui/core/TextField';

<TextField
    placeholder={'请输入'}
    addonBefore={'http://'}
    addonAfter={'.com'}
/>
<TextField
    placeholder={'请输入'}
    addonBefore={<Users />}
/>
`;

export const passwordTextField = `
import TextField from '@para-ui/core/TextField';

<TextField
    label={'密码框'}
    placeholder={'请输入'}
    type={"password"}
/>
<TextField
    label={'密码框(禁止填充)'}
    placeholder={'请输入'}
    type={"password"}
    autoComplete={'new-password'}
/>
`;

export const lengthTextField = `
import TextField from '@para-ui/core/TextField';

<TextField
    placeholder={'请输入'}
    limitLength={10}
/>
`;

export const searchTextField = `
import TextField from '@para-ui/core/TextField';

const arr: any = [
    {
        value: '嘻嘻'
    },
    {
        value: '1123'
    },
    {
        value: '哈哈'
    },
    {
        value: '派拉软件'
    },
    {
        value: '456'
    },
    {
        value: '789'
    }
]

const [valLocal, setValueLocal] = useState<string>('')

const changeValueLocal = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValueLocal(event.target.value)
}

const onSelectLocal = (item: any) => {
    setValueLocal(item.value);
}

const fetchSuggestionsLocal = (str: string, cb: Function) => {
    const data: any[] = [];
    for (let i = 0, l = arr.length; i < l; i++) {
        const item = arr[i];
        if (item.value.indexOf(str) !== -1) data.push(item);
    }
    cb(data);
}

const fetchSuggestions = (str: string, cb: Function) => {
    const data: any[] = [];
    for (let i = 0, l = arr.length; i < l; i++) {
        const item = arr[i];
        if (item.value.indexOf(str) !== -1) data.push(item);
    }
    setTimeout(() => {
        cb(data);
    }, 1000)
}

<TextField
    label={'输入框(本地搜索)'}
    placeholder={'请输入'}
    value={valLocal}
    fetchSuggestions={fetchSuggestionsLocal}
    onSelect={onSelectLocal}
    onChange={changeValueLocal}
/>
<TextField
    label={'输入框(远程搜索)'}
    placeholder={'请输入'}
    value={valLocal}
    fetchSuggestions={fetchSuggestions}
    onSelect={onSelectLocal}
    onChange={changeValueLocal}
/>
`;

export const multilineTextField = `
import TextField from '@para-ui/core/TextField';

<TextField
    placeholder="请输入"
    multiline={true}
/>
<TextField
    placeholder="请输入"
    multiline={true}
    rows={5}
    limitLength={256}
/>
`;
