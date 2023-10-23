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


return(
    <>
        <TextField
        label="输入框"
        placeholder="请输入用户名"
        />
        <TextField
            label="输入框"
            value="禁止修改的文案内容"
            disabled={true}
        />
        <TextField
            label={'输入框'}
            value={val}
            onChange={changeValue}
        />
        <TextField
            label={'输入框'}
            placeholder={'请输入'}
            required={true}
        />
        <TextField
            label={'输入框'}
            placeholder={'请输入'}
            rightIcon={<Users />}
        />
        <TextField
            label="输入框"
            placeholder="请输入"
            error={true}
            helperText="请输入"
        />
        <TextField
            label="输入框"
            placeholder="请输入用户名"
            labelTooltip={{
                tooltip: '帮助提示'
            }}
        />
        <TextField
            label="输入框"
            placeholder="请输入用户名"
            labelTooltip={{
                tooltip: '帮助提示',
                tooltipType: 'line'
            }}
        />
    </>
)
`;

export const sizeTextField = `
import TextField from '@para-ui/core/TextField';


return (
    <>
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
    </>
)

`;

export const allowClearTextField = `
import TextField from '@para-ui/core/TextField';

return (
    <>
        <TextField
        label={'输入框'}
        placeholder={'请输入'}
        allowClear={true}
         />
    </>
)


`;

export const addonTextField = `
import TextField from '@para-ui/core/TextField';


return(
    <>
        <TextField
        label="请输入"
        placeholder={'请输入'}
        addonBefore={'http://'}
        addonAfter={'.com'}
        />
        <TextField
        placeholder={'请输入'}
        className={'before-icon'}
        addonBefore={<Users />}
        />
        <TextField
        label="请输入"
        placeholder="请输入"
        disabled={true}
        addonBefore={'addonBefore'}
        addonAfter={'addonAfter'}
        />
        <TextField
            label="请输入"
            placeholder="请输入"
            required={true}
            addonBefore={'addonBefore'}
            addonAfter={'addonAfter'}
        />
        <TextField
            label="请输入"
            placeholder="请输入"
            error={true}
            helperText="请输入"
            addonBefore={'addonBefore'}
            addonAfter={'addonAfter'}
        />
    </>
)
`;

export const passwordTextField = `
import TextField from '@para-ui/core/TextField';

return(
    <>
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
    </>
)


`;

export const lengthTextField = `
import TextField from '@para-ui/core/TextField';

return (
    <>
        <TextField
        label={'输入框'}
        placeholder={'请输入'}
        limitLength={10}
        />
        <TextField
            label="请输入"
            placeholder="请输入"
            limitLength={20}
            addonBefore={'addonBefore'}
            addonAfter={'addonAfter'}
        />
        <TextField
            label={'多行文本'}
            placeholder="请输入"
            multiline={true}
            rows={5}
            limitLength={256}
        />
    </>
)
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

return (
    <>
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
    </>
)
`;

export const multilineTextField = `
import TextField from '@para-ui/core/TextField';

return (
    <>
        <TextField
        label={'多行文本(不可拖动)'}
        placeholder="请输入"
        multiline={true}
        resize={false}
        />
        <TextField
            label={'多行文本'}
            placeholder="请输入"
            multiline={true}
        />
        <TextField
            label={'多行文本'}
            placeholder="请输入"
            multiline={true}
            disabled={true}
        />
        <TextField
            label={'多行文本'}
            placeholder="请输入"
            multiline={true}
            required={true}
        />
        <TextField
            label={'多行文本'}
            placeholder="请输入"
            multiline={true}
            error={true}
            helperText={'请输入'}
        />
    </>
)
`;
