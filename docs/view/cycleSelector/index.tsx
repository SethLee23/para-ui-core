import React, {FunctionComponent, useState, useRef} from 'react';
import CodeBox from '../../components/codeBox';
import CycleSelector from 'src/CycleSelector';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicCycleSelector, basicCycleSelectorStamp, basicCycleSelectorZone, getTipCycleSelector} from './codeString';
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
            <CodeBox
                code={basicCycleSelectorZone}
                components={{CycleSelector, useState}}
                title={'时区'}
                description={'时区。'}
            >
            </CodeBox>
            <CodeBox
                code={basicCycleSelectorStamp}
                components={{CycleSelector, useState}}
                title={'时间戳'}
                description={'时间戳。'}
            >
            </CodeBox>
            <CodeBox
                code={getTipCycleSelector}
                components={{CycleSelector, useState, useRef}}
                title={'获取提示语'}
                description={'获取提示语。'}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaCycleSelector;
