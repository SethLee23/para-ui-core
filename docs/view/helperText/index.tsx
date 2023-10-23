import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import HelperText from 'src/HelperText';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelperText} from './codeString';
import apiData from './api';
import './index.scss';

const ParaHelperText: FunctionComponent = () => {

    return (
        <div className={'paraui-help-text-demo'}>
            <Title name={'错误提示'}>代码演示</Title>
            <CodeBox
               components={{HelperText}}
                code={basicHelperText}
                title={'基本'}
                description={'标题。'}
            >
                <HelperText
                    helperText={'请输入'}
                />
                <HelperText
                    error={true}
                    helperText={'请输入'}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaHelperText;
