import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Message from 'src/Message';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading} from './codeString';
import apiData from './api';
import './index.scss';

//message
const ParaMessage: FunctionComponent = () => {

    return (
        <div className={'paraui-message-demo'}>
            <Title name={'全局提示'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'最简单的用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaMessage;
