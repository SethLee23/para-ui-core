import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Accordion from 'src/Accordion';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoTips} from './codeString';
import apiData from './api';
import './index.scss';

const ParaCollapse: FunctionComponent = () => {

    return (
        <div className={'paraui-collapse-demo'}>
            <Title name={'折叠面板'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                title={'基本'}
                description={'基本。'}
            >
                
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaCollapse;
