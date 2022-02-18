import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Upload from 'src/Upload';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicHelp} from './codeString';
import apiData from './api';
import './index.scss';

//upload
const ParaUpload: FunctionComponent = () => {

    return (
        <div className={'paraui-upload-demo'}>
            <Title name={'上传'}>代码演示</Title>
            <CodeBox code={basicHelp} title={'基本'} description={'经典款式，用户点击按钮弹出文件选择框。'}>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaUpload;
