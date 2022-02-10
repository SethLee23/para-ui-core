import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Switch from 'src/Switch';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSlider} from './codeString';
import apiData from './api';
import './index.scss';

//switch
const ParaSwitch: FunctionComponent = () => {

    return (
        <div className={'paraui-switch-demo'}>
            <Title name={'开关'}>代码演示</Title>
            <CodeBox code={basicSlider} title={'基本'} description={''}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaSwitch;
