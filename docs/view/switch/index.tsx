import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Switch from 'src/Switch';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSwitch, disabledSwitch, switchWithLoading,switchWithText} from './codeString';
import apiData from './api';
import './index.scss';

//switch
const ParaSwitch: FunctionComponent = () => {
    const onChange = (checked: boolean) => {
        console.log(`switch to ${checked}`);
    };
    return (
        <div className={'paraui-switch-demo'}>
            <Title name={'开关'}>代码演示</Title>
            <CodeBox code={basicSwitch} title={'基本'} description={'最简单的用法。'}>
                <Switch defaultChecked onChange={onChange}/>
            </CodeBox>
            <CodeBox code={disabledSwitch} title={'不可用'} description={'Switch 失效状态。'}>
                <Switch disabled/>
                <br/>
                <br/>
                <Switch disabled defaultChecked/>
            </CodeBox>
            <CodeBox code={switchWithLoading} title={'加载中'} description={'标识开关操作仍在执行中。'}>
                <Switch loading/>
                <br/>
                <br/>
                <Switch loading defaultChecked/>
            </CodeBox>
            <CodeBox code={switchWithText} title={'带有文字'} description={'带有文字的开关。'}>
                <section className={'switch-with-text'}>
                    <span><span>启用</span><Switch defaultChecked/></span>
                    <br/>
                    <br/>
                    <span><span>禁用</span><Switch/></span>
                </section>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaSwitch;
