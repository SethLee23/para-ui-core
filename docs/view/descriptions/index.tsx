import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Descriptions from 'src/Descriptions';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoBox, collapseAutoBox} from './codeString';
import apiData, {apiListData} from './api';
import './index.scss';

const ParaDescriptions: FunctionComponent = () => {
    return (
        <div className={'paraui-descriptions-box-demo'}>
            <Title name={'描述文本+描述列表'}>代码演示</Title>
            <CodeBox
                components={{Descriptions, useState}}
                code={basicAutoBox}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <CodeBox
                components={{Descriptions, useState}}
                code={collapseAutoBox}
                title={'折叠'}
                description={'开启折叠功能，不能带有boder参数。'}
            >
            </CodeBox>
            <APITable data={apiData} />
            <APITable data={apiListData} showApi={false} subTitle={'DescriptionsListProps'}/>
        </div>
    );
};

export default ParaDescriptions;
