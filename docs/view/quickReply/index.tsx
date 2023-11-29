import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import QuickReply, {QuickReplyCode} from "src/QuickReply";
import {basicQuickReply} from './codeString';
import apiData from './api';
import './index.scss';

const ParaQuickReply: FunctionComponent = () => {
    return (
        <div className={'paraui-quick-reply-demo'}>
            <Title name={'快捷回复'}>代码演示</Title>
            <CodeBox
                code={basicQuickReply}
                components={{QuickReply, QuickReplyCode}}
                title={'基本'}
                description={'基本。'}
            >
                <div></div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaQuickReply;
