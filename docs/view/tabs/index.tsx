import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tabs from 'src/Tabs';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading} from './codeString';
import apiData from './api';
import './index.scss';

//tabs
const ParaTabs: FunctionComponent = () => {
    const [value, setValue] = React.useState<any>(0);

    const tabsData = [
        {
            label: 'Tab1',
            value: 0
        },
        {
            label: 'Tab2',
            value: 1
        },
        {
            label: 'Tab3',
            value: 2
        }
    ];

    //change
    const handleChange = (value: any, selectItem: any): void => {
        setValue(value);
        console.log('::::onchange', value, selectItem);
    };

    return (
        <div className={'paraui-tabs-demo'}>
            <Title name={'标签页'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'默认选中第一项。'}>
                <Tabs data={tabsData} value={value} onChange={handleChange}/>
            </CodeBox>
            <CodeBox code={basicSwitch} title={'禁用'} description={'禁用某一项。'}>
                <Tabs data={tabsData} value={value} onChange={handleChange}/>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTabs;
