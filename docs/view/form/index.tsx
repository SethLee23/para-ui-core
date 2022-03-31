import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Form from 'src/Form';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicForm} from './codeString';
import apiData from './api';
import './index.scss';

const ParaAutoTips: FunctionComponent = () => {

    return (
        <div className={'paraui-form-demo'}>
            <Title name={'表单'}>代码演示</Title>
            <CodeBox
                code={basicForm}
                title={'基本'}
                description={'表单。'}
            >
                文档待编写
            </CodeBox>
            <CodeBox
                code={basicForm}
                title={'基本'}
                description={'表单。'}
            >
                文档待编写
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoTips;
