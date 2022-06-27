import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Popover from 'src/Popover';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicPopover} from './codeString';
import apiData from './api';
import './index.scss';

//popover
const ParaPopover: FunctionComponent = () => {

    return (
        <div className={'paraui-popover-demo'}>
            <Title name={'弹出框'}>代码演示</Title>
            <CodeBox code={basicPopover} title={'基本'} description={'简单的弹出框。'}>
                <Popover content={<p style={{padding: 15}}>The content of the Popover.</p>}>
                    <Button variant={'outlined'}>Open Popover</Button>
                </Popover>
            </CodeBox>
            <APITable data={apiData} link={'https://v4.mui.com/zh/api/popover'}/>
        </div>
    );
};

export default ParaPopover;
