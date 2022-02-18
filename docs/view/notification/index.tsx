import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Notification from 'src/Notification';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelp, helpNotArrow, helpPlacement, anchorHelp, interactiveHelp} from './codeString';
import apiData from './api';
import './index.scss';

//notification
const ParaNotification: FunctionComponent = () => {

    return (
        <div className={'paraui-notification-demo'}>
            <Title name={'通知提醒框'}>代码演示</Title>
            <CodeBox code={basicHelp} title={'基本'} description={'最简单的用法，4.5 秒后自动关闭。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaNotification;
