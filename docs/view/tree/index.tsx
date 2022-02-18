import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tree from 'src/Tree';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelp} from './codeString';
import apiData from './api';
import './index.scss';

//tree
const ParaTree: FunctionComponent = () => {

    return (
        <div className={'paraui-tree-demo'}>
            <Title name={'树形控件'}>代码演示</Title>
            <CodeBox code={basicHelp} title={'基本'} description={'最简单的用法，4.5 秒后自动关闭。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTree;
