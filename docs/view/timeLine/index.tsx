import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Timeline from 'src/Timeline';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading} from './codeString';
import apiData from './api';
import './index.scss';

//timeLine
const ParaTimeLine: FunctionComponent = () => {

    return (
        <div className={'paraui-timeLine-demo'}>
            <Title name={'时间轴'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'最简单的用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTimeLine;
