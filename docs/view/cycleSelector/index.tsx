import React, {FunctionComponent, useRef, useState} from 'react';
import CodeBox from '../../components/codeBox';
import CycleSelector from 'src/CycleSelector';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicCycleSelector} from './codeString';
import apiData from './api';
import './index.scss';

const ParaCycleSelector: FunctionComponent = () => {

    return (
        <div className={'paraui-cycle-selector-demo'}>
            <Title name={'周期选择器'}>代码演示</Title>
            <CodeBox
                code={basicCycleSelector}
                components={{CycleSelector, useState}}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaCycleSelector;
