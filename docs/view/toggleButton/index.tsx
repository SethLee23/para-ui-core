import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import ToggleButton from 'src/ToggleButton';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading} from './codeString';
import apiData from './api';
import './index.scss';

//toggleButton
const ParaToggleButton: FunctionComponent = () => {

    return (
        <div className={'paraui-toggleButton-demo'}>
            <Title name={'切换按钮'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'最简单的用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaToggleButton;
