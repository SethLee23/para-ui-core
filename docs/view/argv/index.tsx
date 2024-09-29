import React, { FunctionComponent, useRef, useState } from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import { basic } from './codeString';
import apiData from './api';
import './index.scss';
import Argv from 'src/Argv';

const ParaAutoBox: FunctionComponent = () => {
    return (
        <div className={'paraui-anchor-demo'}>
            <Title name={'环境变量'}>代码演示</Title>
            <CodeBox
                code={basic}
                title={'基本'}
                description={'基本'}
                components={{ Argv }}
            />
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoBox;
