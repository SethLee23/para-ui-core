import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import TextField from 'src/TextField';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoTips} from './codeString';
import apiData from './api';
import './index.scss';

//message
const ParaAutoTips: FunctionComponent = () => {
    const [val, setValue] = useState<string>('')

    const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value)
    }

    return (
        <div className={'paraui-text-field-demo'}>
            <Title name={'输入框'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                title={'基本'}
                description={'输入框'}
            >
                <TextField
                    value={val}
                    limitLength={16}
                    onChange={changeValue}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoTips;
