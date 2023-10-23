import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import AutoTips, {AutoTipsMultiline} from 'src/AutoTips';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoTips, posAutoTips, contentAutoTips, autoTipsMultilineDemo} from './codeString';
import apiData from './api';
import './index.scss';

const ParaAutoTips: FunctionComponent = () => {
    return (
        <div className={'paraui-autotips-demo'}>
            <Title name={'超出省略'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                components={{AutoTips,AutoTipsMultiline}}
                title={'基本（单行）'}
                description={'当文本超出外容器,自动省略,鼠标移入显示。'}
            >
                <div style={{width: '100px'}}>
                    <AutoTips>超出超出超出超出超出超出超出超出超出超出</AutoTips>
                </div>
            </CodeBox>
            <CodeBox
                code={posAutoTips}
                components={{AutoTips,AutoTipsMultiline}}
                title={'文字提示位置（单行）'}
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
                title={'自定义超出内容（单行）'}
                components={{AutoTips,AutoTipsMultiline}}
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
            <CodeBox
                code={autoTipsMultilineDemo}
                components={{AutoTips,AutoTipsMultiline}}
                title={'多行文本...'}
                description={
                    <div>
                        <p>1. 只支持文本</p>
                        <p>2. 默认超出2行...</p>
                        <p>3. refresh参数强制刷新（会重新计算行数）</p>
                    </div>
                }
            >
                <div style={{width: '100px'}}>
                    <AutoTipsMultiline line={3}>超出超出超出超出超出超出超出超出超出超出</AutoTipsMultiline>
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoTips;
