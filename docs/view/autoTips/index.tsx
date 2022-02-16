import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import AutoTips from 'src/AutoTips';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoTips, posAutoTips, contentAutoTips} from './codeString';
import apiData from './api';
import './index.scss';

//message
const ParaAutoTips: FunctionComponent = () => {

    return (
        <div className={'paraui-autotips-demo'}>
            <Title name={'超出...'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                title={'基本'}
                description={'当文本超出外容器,自动...,鼠标移入显示。'}
            >
                <div style={{width: '100px'}}>
                    <AutoTips>超出超出超出超出超出超出超出超出超出超出</AutoTips>
                </div>
            </CodeBox>
            <CodeBox
                code={posAutoTips}
                title={'文字提示位置'}
                description={'修改placement的值,改变文本提示的位置。'}
            >
                <div style={{width: '100px'}}>
                    <AutoTips
                        placement={"top-start"}
                    >超出超出超出超出超出超出超出超出超出超出</AutoTips>
                </div>
            </CodeBox>
            <CodeBox
                code={contentAutoTips}
                title={'自定义超出内容'}
                description={'传入tips属性,值为超出后鼠标移上去显示的内容。'}
            >
                <div style={{width: '100px'}}>
                    <AutoTips
                        tips={
                            <div>自定义超出内容</div>
                        }
                    >超出超出超出超出超出超出超出超出超出超出</AutoTips>
                </div>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaAutoTips;
