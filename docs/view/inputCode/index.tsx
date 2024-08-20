import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputCode} from './codeString';
import apiData from './api';
import {Delay} from '@paraview/lib';
import './index.scss';

const ParaInputCode: FunctionComponent = () => {
    return (
        <div className={'paraui-input-code-demo'}>
            <Title name={'验证码'}>代码演示</Title>
            <CodeBox
                code={basicInputCode}
                components={{useState, Delay}}
                title={'卡片'}
                description={<>
                    <p>1. refreshCountdown为undefined不显示提示语</p>
                </>}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputCode;
