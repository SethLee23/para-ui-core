import React, { FunctionComponent, useState } from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import { basic, border, customIcon, feedback, title } from './codeString';
import apiData from './api';
import Prompt from 'src/Prompt';
import './index.scss';

//help
const ParaPrompt: FunctionComponent = () => {
    return (
        <div className={'paraui-prompt-demo'}>
            <Title name={'高亮提示'}>代码演示</Title>
            <CodeBox
                components={{ Prompt }}
                code={basic}
                title={'基本'}
                description={'最简单的用法。'}
            ></CodeBox>
            <CodeBox
                components={{ Prompt }}
                code={title}
                title={'标题和多行内容'}
                description={'标题和多行内容分别展示'}
            ></CodeBox>
            <CodeBox
                components={{ Prompt }}
                code={border}
                title={'带描边'}
                description={'带描边的提示'}
            ></CodeBox>
            <CodeBox
                components={{ Prompt }}
                code={customIcon}
                title={'自定义图标'}
                description={'可以自定义左上方图标'}
            ></CodeBox>
            <CodeBox
                components={{ Prompt }}
                code={feedback}
                title={'反馈提示'}
                description={'另一种提示方式，带关闭按钮'}
            ></CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaPrompt;
