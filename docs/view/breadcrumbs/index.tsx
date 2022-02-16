import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Breadcrumbs from 'src/Breadcrumbs';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoTips} from './codeString';
import apiData from './api';
import './index.scss';

const ParaBreadcrumbs: FunctionComponent = () => {
    return (
        <div className={'paraui-breadcrumbs-demo'}>
            <Title name={'面包屑'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                title={'基本'}
                description={'基本。'}
            >
                <Breadcrumbs list={[]}/>
            </CodeBox>

            <APITable data={apiData}/>
        </div>
    );
};

export default ParaBreadcrumbs;
