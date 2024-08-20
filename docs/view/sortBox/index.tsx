import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSortBox, borderSortBox, noneSortBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSortBox: FunctionComponent = () => {

    return (
        <div className={'paraui-sort-box-demo'}>
            <Title name={'排序容器'}>代码演示</Title>
            <CodeBox
                code={basicSortBox}
                components={{useState}}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <CodeBox
                code={borderSortBox}
                components={{useState}}
                title={'边框'}
                description={'边框。'}
            >
            </CodeBox>
            <CodeBox
                code={noneSortBox}
                components={{useState}}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSortBox;
