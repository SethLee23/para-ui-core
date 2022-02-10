import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tabs from 'src/Tabs';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading} from './codeString';
import apiData from './api';
import './index.scss';

//tabs
const ParaTabs: FunctionComponent = () => {

    return (
        <div className={'paraui-tabs-demo'}>
            <Title name={'标签页'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'最简单的用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTabs;
