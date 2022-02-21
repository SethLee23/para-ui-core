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
    const treeData = [
        {
            title: '0-0',
            key: '0-0',
            children: [
                {
                    title: '0-0-0',
                    key: '0-0-0',
                    children: [
                        {title: '0-0-0-0', key: '0-0-0-0'},
                        {title: '0-0-0-1', key: '0-0-0-1'},
                        {title: '0-0-0-2', key: '0-0-0-2'},
                    ],
                },
                {
                    title: '0-0-1',
                    key: '0-0-1',
                    children: [
                        {title: '0-0-1-0', key: '0-0-1-0'},
                        {title: '0-0-1-1', key: '0-0-1-1'},
                        {title: '0-0-1-2', key: '0-0-1-2'},
                    ],
                },
                {
                    title: '0-0-2',
                    key: '0-0-2',
                },
            ],
        }
    ];

    return (
        <div className={'paraui-tree-demo'}>
            <Title name={'树形控件'}>代码演示</Title>
            <CodeBox code={basicHelp} title={'基本'} description={'最简单的用法，4.5 秒后自动关闭。'}>
                <Tree
                    treeData={treeData}
                    checkable={true}
                    actionsCallback={(nodeData: any, type: any) => {
                        console.log(nodeData, type)
                    }}
                />
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTree;
