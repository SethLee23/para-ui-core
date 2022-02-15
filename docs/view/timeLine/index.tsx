import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Timeline from 'src/Timeline';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {iconTimeLine, numTimeLine, alternateTimeline, alignTimeline} from './codeString';
import apiData from './api';
import Complete from '@para-ui/icons/CheckCircleF';
import './index.scss';

//timeLine
const ParaTimeLine: FunctionComponent = () => {
    const iconData = [
        {
            dotIcon: <Complete/>,
            content: Date(),
        },
        {
            dotIcon: <Complete/>,
            content: Date(),
        },
        {
            dotIcon: <Complete/>,
            content: Date()
        }
    ];
    const numData = [
        {
            content: 'one',
        },
        {
            content: 'two'
        },
        {
            content: 'three',
            disabled: true
        }
    ];

    const data = [
        {
            content: 'one',
        },
        {
            content: 'two'
        },
        {
            content: 'three',
            disabled: true
        }
    ];

    return (
        <div className={'paraui-timeLine-demo'}>
            <Title name={'时间轴'}>代码演示</Title>
            <CodeBox code={iconTimeLine} title={'图标模式'} description={'图标时间轴'}>
                <Timeline data={iconData}/>
            </CodeBox>
            <CodeBox code={numTimeLine} title={'数字模式'} description={'数字时间轴，包含设置禁用状态'}>
                <Timeline data={numData}/>
            </CodeBox>
            <CodeBox code={alignTimeline} title={'内容排列方向'} description={'align 可以设置内容位于时间轴的位置'}>
                <Timeline data={data} align={'right'}/>
            </CodeBox>
            <CodeBox code={alternateTimeline} title={'交替展现'} description={'内容在时间轴两侧轮流出现。'}>
                <Timeline data={data} align={'alternate'}/>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTimeLine;
