import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Empty from 'src/Empty';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicEmpty, sizeEmpty, customEmpty, refreshEmpty} from './codeString';
import apiData from './api';
import './index.scss';

//empty
const ParaEmpty: FunctionComponent = () => {

    return (
        <div className={'paraui-empty-demo'}>
            <Title name={'空状态'}>代码演示</Title>
            <CodeBox components={{Empty}} code={basicEmpty} title={'基本'} description={'简单的展示。'}>
                <Empty/>
            </CodeBox>
            <CodeBox components={{Empty}} code={sizeEmpty} title={'尺寸'} description={'size 属性定义大小尺寸，默认为large。'}>
                <section className={'empty-code'}>
                    <Empty size={'small'}/>
                    <Empty/>
                </section>
            </CodeBox>
            <CodeBox components={{Empty}} code={customEmpty} title={'自定义'} description={'自定义图片、描述。'}>
                <Empty image={'https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg'}
                       description={'自定义描述'}
                       size={'small'}/>
            </CodeBox>
            <CodeBox components={{Empty}} code={refreshEmpty} title={'点击刷新'} description={'显示点击刷新按钮。'}>
                <Empty size={'small'}
                       showRefresh
                       onRefresh={() => {
                           console.log('refresh');
                       }}
                />
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaEmpty;
