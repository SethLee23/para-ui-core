import React, {FunctionComponent, useRef, useState, useEffect} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {successResult, errorResult, loadingResult, iconResult, timerResult} from './codeString';
import apiData from './api';
import './index.scss';

const ParaResult: FunctionComponent = () => {

    return (
        <div className={'paraui-result-box-demo'}>
            <Title name={'结果'}>代码演示</Title>
            <CodeBox
                code={successResult}
                title={'成功'}
                description={'成功。'}
            >
            </CodeBox>
            <CodeBox
                code={errorResult}
                title={'错误'}
                description={'错误。'}
            >
            </CodeBox>
            <CodeBox
                code={loadingResult}
                title={'加载中'}
                description={'加载中。'}
            >
            </CodeBox>
            <CodeBox
                code={iconResult}
                title={'自定义插画'}
                description={'自定义插画。'}
            >
            </CodeBox>
            <CodeBox
                code={timerResult}
                title={'倒计时'}
                description={'倒计时。'}
                components={{useState, useRef, useEffect}}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaResult;
