import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tooltip from 'src/Tooltip';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading} from './codeString';
import apiData from './api';
import './index.scss';

//toolTip
const ParaTooltip: FunctionComponent = () => {

    return (
        <div className={'paraui-toolTip-demo'}>
            <Title name={'文字提示'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'最简单的用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTooltip;
