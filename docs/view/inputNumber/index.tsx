import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import InputNumber from 'src/InputNumber';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputNumber} from './codeString';
import apiData from './api';
import './index.scss';

const ParaInputNumber: FunctionComponent = () => {
    const [val, setVal] = useState<number>(-2)
    const change = (val: any) => {
        console.log(val)
        setVal(val)
    }

    return (
        <div className={'paraui-input-number-demo'}>
            <Title name={'数字输入框'}>代码演示</Title>
            <CodeBox
                code={basicInputNumber}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <InputNumber
                    max={5}
                    min={0}
                    value={val}
                    onChange={change}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputNumber;
