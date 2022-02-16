import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import AutoTips from 'src/AutoTips';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoTips} from './codeString';
import apiData from './api';
import './index.scss';

const ParaCheckbox: FunctionComponent = () => {
    return (
        <div className={'paraui-checkbox-demo'}>
            <Title name={'面包屑'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <div style={{width: '100px'}}>
                    <AutoTips>超出超出超出超出超出超出超出超出超出超出</AutoTips>
                </div>
            </CodeBox>

            <APITable data={apiData}/>
        </div>
    );
};

export default ParaCheckbox;
