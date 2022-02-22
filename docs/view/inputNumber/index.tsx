import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import AutoTips from 'src/AutoTips';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputNumber} from './codeString';
import apiData from './api';
import './index.scss';

const ParaInputNumber: FunctionComponent = () => {

    return (
        <div className={'paraui-input-number-demo'}>
            <Title name={'超出...'}>代码演示</Title>
            <CodeBox
                code={basicInputNumber}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <div style={{width: '100px'}}>
                    <AutoTips>超出超出超出超出超出超出超出超出超出超出</AutoTips>
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputNumber;
