import React, { FunctionComponent, useRef, useState } from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import { basic, titleDemo, treeDemo } from './codeString';
import apiData from './api';
import './index.scss';
import Anchor from 'src/Anchor';

const ParaAutoBox: FunctionComponent = () => {
    return (
        <div className={'paraui-anchor-demo'}>
            <Title name={'锚点'}>代码演示</Title>
            <CodeBox
                code={basic}
                title={'基本'}
                description={'基本'}
                components={{ Anchor }}
            />
            <CodeBox
                code={titleDemo}
                title={'带标题'}
                description={'收起、全部展开、搜索，只有带标题的锚点才有这些功能'}
                components={{ Anchor }}
            />
            <CodeBox
                code={treeDemo}
                title={'树形目录'}
                description={'树形结构的目录'}
                components={{ Anchor }}
            />
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoBox;
