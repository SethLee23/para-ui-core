import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaMultiValueBox: FunctionComponent = () => {
    return (
        <div className={'paraui-multi-value-box-demo'}>
            <Title name={'多值框'}>代码演示</Title>
            <CodeBox
                code={basicAutoBox}
                title={'基本'}
                description={'基本。'}
            >
                待开发
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaMultiValueBox;
