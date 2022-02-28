import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import InputLang from 'src/InputLang';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputLang} from './codeString';
import apiData from './api';
import './index.scss';

const ParaInputLang: FunctionComponent = () => {
    const [val, setValue] = useState<any>({zh: '输入框'})

    return (
        <div className={'paraui-input-lang-demo'}>
            <Title name={'超出...'}>代码演示</Title>
            <CodeBox
                code={basicInputLang}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <InputLang
                    defaultValue={val}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputLang;
