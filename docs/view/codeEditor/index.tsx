import React, {FunctionComponent, useRef, useState, useContext, useEffect, createElement} from 'react';
import ReactDOM from 'react-dom';
import {SnackSDK} from '@para-snack/core';
import {Context} from '@paraview/lib';
import Global from "../../context/global";
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import Loading from 'src/Loading';
import {basicCodeEditor} from './codeString';
import apiData, {apiCodeEditorData, apiSuggestionsPorpsData} from './api';
import './index.scss';

const ParaCodeEditor: FunctionComponent = () => {
    const {
        Message
    } = useContext(Global);

    return (
        <div className={'paraui-code-editor-demo'}>
            <Title name={'代码编辑器'}>代码演示</Title>
            <CodeBox
                code={basicCodeEditor}
                title={'基本'}
                description={'基本。'}
                components={{
                    Message,
                    React,
                    Context,
                    SnackSDK,
                    ReactDOM,
                    useState,
                    useEffect,
                    useRef,
                    createElement,
                    Loading
                }}
            >
            </CodeBox>
            <APITable data={apiData} subTitle={'EditorProps'} />
            <APITable data={apiCodeEditorData} showApi={false} subTitle={'EditorClassProps'}/>
            <APITable data={apiCodeEditorData} showApi={false} subTitle={'EditorClassProps'}/>
            <APITable data={apiSuggestionsPorpsData} showApi={false} subTitle={'SuggestionsPorps'}/>
        </div>
    );
};

export default ParaCodeEditor;
