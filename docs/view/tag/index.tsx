import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tag from 'src/Tag';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading} from './codeString';
import apiData from './api';
import './index.scss';

//tags
const ParaTag: FunctionComponent = () => {

    return (
        <div className={'paraui-tag-demo'}>
            <Title name={'标签'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'最简单的用法。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTag;
