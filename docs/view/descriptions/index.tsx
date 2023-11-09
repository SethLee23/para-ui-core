import React, {FunctionComponent, useRef, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Descriptions from 'src/Descriptions';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaDescriptions: FunctionComponent = () => {
    return (
        <div className={'paraui-auto-box-demo'}>
            <Title name={'超出自适应盒子'}>代码演示</Title>
            <CodeBox
                components={{Descriptions}}
                code={basicAutoBox}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaDescriptions;
