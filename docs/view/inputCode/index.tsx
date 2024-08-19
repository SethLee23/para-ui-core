import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputCode} from './codeString';
import apiData from './api';
import './index.scss';

import InputCode from "src/InputCode";

const ParaInputCode: FunctionComponent = () => {
    return (
        <InputCode.Card />
    )
    return (
        <div className={'paraui-input-code-demo'}>
            <Title name={'验证码'}>代码演示</Title>
            <CodeBox
                code={basicInputCode}
                components={{useState}}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputCode;
