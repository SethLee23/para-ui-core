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
                description={
                    <div>
                        <p>1. 可以通过 zoomLength 设置收缩容器展开时候的宽/高</p>
                        <p>2. spacing 设置展开收缩按钮是否占位置</p>
                    </div>
                }
            >
                <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>
                    <CollapseLayout
                        zoomLength={300}
                        spacing={0}
                        defaultContent={
                            <div style={{height: '100%'}}>
                                默认自适应容器
                            </div>
                        }
                        displayContent={
                            <div style={{height: '100%', borderRight: '1px solid rgba(171, 176, 185, 0.40)'}}>
                                展开收缩容器
                            </div>
                        }
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={basicAutoBox}
                title={'向右收缩'}
                description={'向右收缩'}
            >
                <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>
                    <CollapseLayout
                        zoomLength={300}
                        spacing={0}
                        type={'right'}
                        defaultContent={
                            <div style={{height: '100%'}}>
                                默认自适应容器
                            </div>
                        }
                        displayContent={
                            <div style={{height: '100%', borderLeft: '1px solid rgba(171, 176, 185, 0.40)'}}>
                                展开收缩容器
                            </div>
                        }
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={basicAutoBox}
                title={'向上收缩'}
                description={'向上收缩'}
            >
                <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>
                    <CollapseLayout
                        zoomLength={300}
                        spacing={0}
                        type={'top'}
                        defaultContent={
                            <div style={{height: '100%'}}>
                                默认自适应容器
                            </div>
                        }
                        displayContent={
                            <div style={{height: '100%', borderBottom: '1px solid rgba(171, 176, 185, 0.40)'}}>
                                展开收缩容器
                            </div>
                        }
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={basicAutoBox}
                title={'向下收缩'}
                description={'向下收缩'}
            >
                <div style={{height: '500px', boxShadow: '0px 2px 8px 0px rgba(171, 176, 185, 0.40)'}}>
                    <CollapseLayout
                        zoomLength={300}
                        spacing={0}
                        type={'bottom'}
                        defaultContent={
                            <div style={{height: '100%'}}>
                                默认自适应容器
                            </div>
                        }
                        displayContent={
                            <div style={{height: '100%', borderTop: '1px solid rgba(171, 176, 185, 0.40)'}}>
                                展开收缩容器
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
