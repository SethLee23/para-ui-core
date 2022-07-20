import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Selector from 'src/Selector';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSelector} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSelector: FunctionComponent = () => {

    return (
        <div className={'paraui-selector-demo paraui-form'}>
            <Title name={'选择器'}>代码演示</Title>
            <CodeBox
                code={basicSelector}
                title={'基本'}
                description={'基本。'}
            >
                <Selector />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelector;
