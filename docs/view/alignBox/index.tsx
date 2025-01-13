import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import FeiShu from "@para-ui/icons/FeiShu";
import Application from "@para-ui/icons/Application";
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAlignBox, flexAlignBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaAlignBox: FunctionComponent = () => {

    return (
        <div className={'paraui-align-box-demo'}>
            <Title name={'对齐容器'}>代码演示</Title>
            <CodeBox
                code={basicAlignBox}
                title={'vertical居中'}
                description={
                    <>
                        其他样式通过style复写（超出隐藏，行内标签，换行不换行）
                    </>
                }
                components={{FeiShu, Application}}
            >
            </CodeBox>
            <CodeBox
                code={flexAlignBox}
                title={'flex居中'}
                description={
                    <>
                        其他样式通过style复写（超出隐藏，行内标签，换行不换行）
                    </>
                }
                components={{FeiShu, Application}}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAlignBox;
