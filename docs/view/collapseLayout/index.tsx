import React, {FunctionComponent, useRef, useState} from 'react';
import CodeBox from '../../components/codeBox';
import CollapseLayout from 'src/CollapseLayout';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaCollapseLayout: FunctionComponent = () => {

    return (
        <div className={'paraui-collapse-layout-demo'}>
            <Title name={'分栏收缩容器'}>代码演示</Title>
            <CodeBox
                code={basicAutoBox}
                title={'基本'}
                description={'基本。'}
            >
                <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>
                    <CollapseLayout
                        zoomLength={200}
                        spacing={0}
                        defaultContent={
                            <div style={{height: '100%'}}>
                                哈哈哈哈哈哈哈哈
                            </div>
                        }
                        displayContent={
                            <div style={{height: '100%', borderRight: '1px solid rgba(171, 176, 185, 0.40)'}}>
                                哈哈哈哈哈哈哈哈
                            </div>
                        }
                    />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaCollapseLayout;
