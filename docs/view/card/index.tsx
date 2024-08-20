import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicCard, lineNumCard, lineResizeCard, scrollCard} from './codeString';
import {Delay} from '@paraview/lib';
import apiData from './api';
import './index.scss';

const ParaCard: FunctionComponent = () => {

    return (
        <div className={'paraui-card-demo'}>
            <Title name={'卡片'}>代码演示</Title>
            <CodeBox
                code={basicCard}
                components={{useState}}
                title={'固定宽度'}
                description={'固定宽度。'}
            >
            </CodeBox>
            <CodeBox
                code={lineNumCard}
                components={{useState}}
                title={'固定个数'}
                description={'固定个数。'}
            >
            </CodeBox>
            <CodeBox
                code={lineResizeCard}
                components={{useState}}
                title={'自适应个数'}
                description={'自适应个数。'}
            >
            </CodeBox>
            <CodeBox
                code={scrollCard}
                components={{useState, Delay}}
                title={'滚动加载'}
                description={'滚动加载。'}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaCard;
