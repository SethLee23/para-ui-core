import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Popover from 'src/Popover';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelp} from './codeString';
import apiData from './api';
import './index.scss';

//popover
const ParaPopover: FunctionComponent = () => {

    return (
        <div className={'paraui-popover-demo'}>
            <Title name={'弹出框'}>代码演示</Title>
            <CodeBox code={basicHelp} title={'基本'} description={'简单的弹出框。'}>
                {/*<Help title={'帮助提示'}/>*/}
            </CodeBox>
            <APITable data={apiData} link={'https://v4.mui.com/zh/api/popover'}/>
        </div>
    );
};

export default ParaPopover;
