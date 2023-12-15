import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import QuickReply, {QuickReplyCode, QuickReplyCodeListProps, QuickReplyCodeProps} from "src/QuickReply";
import {basicQuickReply, basicQuickReplyCode} from './codeString';
import apiData, {apiDataList} from './api';
import './index.scss';

const ParaQuickReply: FunctionComponent = () => {
    return (
        <div className={'paraui-quick-reply-demo'}>
            <Title name={'快捷回复'}>代码演示</Title>
            <CodeBox
                code={basicQuickReplyCode}
                components={{QuickReply, QuickReplyCode, useState}}
                title={'选择器'}
                description={'基本。'}
            >
            </CodeBox>
            <CodeBox
                code={basicQuickReply}
                components={{QuickReply, QuickReplyCode, useState}}
                title={'快捷回复'}
                description={'基本。'}
            >
            </CodeBox>
            <APITable data={apiDataList} subTitle={'QuickReplyCodeProps'} />
            <APITable data={apiData} subTitle={'QuickReplyProps'} showApi={false} />
        </div>
    );
};

export default ParaQuickReply;
