import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import InputLang from 'src/InputLang';
import {$prefixCls} from 'src/GlobalContext/constant';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputLang, customInputLang, sizeInputLang} from './codeString';
import apiData from './api';
import './index.scss';

const ParaInputLang: FunctionComponent = () => {
    const [val, setValue] = useState<any>({zh: '输入框'})

    const change = (val: any) => {
        setValue(val)
    }

    return (
        <div className={`paraui-input-lang-demo ${$prefixCls}-form`}>
            <Title name={'国际化输入框'}>代码演示</Title>
            <CodeBox
                components={{InputLang,useState}}
                code={basicInputLang}
                title={'基本'}
                description={'默认语言列表有中文跟英文。'}
            >
                <InputLang
                    label={'国际化'}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
                <InputLang
                    label={'国际化'}
                    required={true}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
                <InputLang
                    label={'国际化'}
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
                <InputLang
                    label={'国际化'}
                    error={true}
                    helperText={'请输入'}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
                <InputLang
                    label={'国际化'}
                    labelTooltip={{tooltip: '帮助提示'}}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
                <InputLang
                    label={'国际化'}
                    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
            </CodeBox>
            <CodeBox
                code={sizeInputLang}
                title={'大小'}
                components={{InputLang,useState}}
                description={'大小。'}
            >
                <InputLang
                    label={'国际化(大)'}
                    size={"large"}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
                <InputLang
                    label={'国际化(中)'}
                    size={"medium"}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
                <InputLang
                    label={'国际化(小)'}
                    size={"small"}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
            </CodeBox>
            <CodeBox
                code={customInputLang}
                title={'自定义语言列表'}
                components={{InputLang,useState}}
                description={'自定义语言列表, langList 下拉选项。'}
            >
                <InputLang
                    value={val}
                    label={'国际化'}
                    langList={[{label: '中文', value: 'zh'}, {label: '英文', value: 'en'}]}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                    onChange={change}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputLang;
