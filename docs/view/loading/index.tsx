import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Loading from 'src/Loading';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicLoading} from './codeString';
import apiData from './api';
import './index.scss';

const ParaLoading: FunctionComponent = () => {
    return (
        <div className={'paraui-loading-demo'}>
            <Title name={'Loading'}>代码演示</Title>
            <CodeBox
                code={basicLoading}
                components={{Loading}}
                title={'基本'}
                description={'基本。'}
            >
                <div>
                    <p>
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                        载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件加载组件
                    </p>
                    <Loading />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaLoading;
