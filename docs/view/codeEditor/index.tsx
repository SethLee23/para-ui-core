import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicCodeEditor} from './codeString';
import apiData, {apiCodeEditorData, apiSuggestionsPorpsData} from './api';
import './index.scss';

const ParaCodeEditor: FunctionComponent = () => {
    return (
        <div className={'paraui-code-editor-demo'}>
            <Title name={'代码编辑器'}>代码演示</Title>
            <CodeBox
                code={basicCodeEditor}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <APITable data={apiData} subTitle={'EditorProps'} />
            <APITable data={apiCodeEditorData} showApi={false} subTitle={'CodeEditorSnackClassProps'} />
            <APITable data={apiSuggestionsPorpsData} showApi={false} subTitle={'SuggestionsPorps'} />
        </div>
    );
};

export default ParaCodeEditor;
