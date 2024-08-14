import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoButton, bathAutoButton} from './codeString';
import apiData from './api';
import Plus from "@para-ui/icons/Plus";
import './index.scss';

const ParaAutoButton: FunctionComponent = () => {
    return (
        <div className={'paraui-auto-button-demo'}>
            <Title name={'超出自适应按钮'}>代码演示</Title>
            <CodeBox
                code={basicAutoButton}
                components={{useState, Plus}}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <CodeBox
                code={bathAutoButton}
                components={{useState, Plus}}
                title={'带批量按钮'}
                description={'带批量按钮。'}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoButton;
