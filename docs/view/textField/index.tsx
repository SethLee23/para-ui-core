import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import TextField from 'src/TextField';
import {$prefixCls} from 'src/GlobalContext/constant';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import Users from "@para-ui/icons/Users";
import {
    basicTextField,
    sizeTextField,
    addonTextField,
    passwordTextField,
    lengthTextField,
    searchTextField,
    multilineTextField,
    allowClearTextField
} from './codeString';
import apiData from './api';
import './index.scss';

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

const ParaTextField: FunctionComponent = () => {
    const [val, setValue] = useState<string>('')
    const [valLocal, setValueLocal] = useState<string>('')

    const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value)
    }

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
        <div className={`paraui-text-field-demo ${$prefixCls}-form`}>
            <Title name={'输入框'}>代码演示</Title>
            <CodeBox
                code={basicTextField}
                title={'基本'}
                description={'基本用法。'}
            >
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    onFocus={()=>{console.log(123)}}
                />
                <TextField
                    label="输入框"
                    value="禁止修改的文案内容"
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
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
                    label={'输入框'}
                    placeholder={'请输入'}
                    rightIcon={'RMB'}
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
            </CodeBox>
            <CodeBox
                code={sizeTextField}
                title={'二种大小'}
                description={'我们为 <TextField /> 输入框定义了二种尺寸（大(默认)、中），高度分别为32px 和 28px。'}
            >
                <TextField
                    label={'输入框(大)'}
                    placeholder={'请输入'}
                    size={"large"}
                />
                <TextField
                    label={'输入框(中)'}
                    placeholder={'请输入'}
                    size={"medium"}
                />
                {/*<TextField
                    label={'输入框(小)'}
                    placeholder={'请输入'}
                    size={"small"}
                    addonBefore={'http://'}
                    addonAfter={'.com'}
                />*/}
            </CodeBox>
            <CodeBox
                code={addonTextField}
                title={'前置/后置标签'}
                description={'用于配置一些固定组合。'}
            >
                <TextField
                    label="请输入"
                    placeholder={'请输入'}
                    addonBefore={'http://'}
                    addonAfter={'.com'}
                />
                <TextField
                    label="请输入"
                    className={'before-icon'}
                    placeholder={'请输入'}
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
            </CodeBox>
            <CodeBox
                code={passwordTextField}
                title={'密码框'}
                description={'密码框禁止填充增加autoComplete=new-password,普通文本框添加autocomplete=off。'}
            >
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
            </CodeBox>
            <CodeBox
                code={lengthTextField}
                title={'长度限制'}
                description={'输入框失去焦点,会触发长度限制规则。'}
            >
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
                    disabled={true}
                    limitLength={256}
                />
            </CodeBox>
            <CodeBox
                code={allowClearTextField}
                title={'显示清空按钮'}
                description={'显示清空按钮。'}
            >
                <TextField
                    label={'输入框'}
                    placeholder={'请输入'}
                    allowClear={true}
                />
                <TextField
                    label={'输入框'}
                    placeholder={'请输入'}
                    rightIcon={<Users />}
                    allowClear={true}
                />
                <TextField
                    label="请输入"
                    placeholder={'请输入'}
                    addonBefore={'http://'}
                    addonAfter={'.com'}
                    allowClear={true}
                />
                <TextField
                    label={'输入框'}
                    placeholder={'请输入'}
                    limitLength={10}
                    allowClear={true}
                />
            </CodeBox>
            <CodeBox
                code={searchTextField}
                title={'模糊匹配'}
                description={'分为本地搜索,远程搜索。'}
            >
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
            </CodeBox>
            <CodeBox
                code={multilineTextField}
                title={'多行文本'}
                description={'多行文本。'}
            >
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
                    allowClear={false}
                    limitLength={200}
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
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaTextField;
