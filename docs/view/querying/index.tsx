import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Querying from 'src/Querying';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicQuerying, sizeQuerying, customQuerying} from './codeString';
import apiData from './api';
import './index.scss';

//Querying
const ParaQuerying: FunctionComponent = () => {

    return (
        <div className={'paraui-querying-demo'}>
            <Title name={'查询中'}>代码演示</Title>
            <CodeBox components={{Querying}} code={basicQuerying} title={'基本'} description={'简单的展示。'}>
                <Querying/>
            </CodeBox>
            <CodeBox components={{Querying}} code={sizeQuerying} title={'尺寸'} description={'size 属性定义大小尺寸，默认为large。'}>
                <section className={'querying-code'}>
                    <Querying size={'small'}/>
                    <Querying/>
                </section>
            </CodeBox>
            <CodeBox components={{Querying}} code={customQuerying} title={'自定义'} description={'自定义图片、描述。'}>
                <Querying image={'https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg'}
                          description={'自定义描述'}
                          size={'small'}/>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaQuerying;
