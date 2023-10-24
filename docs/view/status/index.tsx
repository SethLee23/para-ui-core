import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Status from 'src/Status';
import APITable from '../../components/apiTable';
import NavTitle from '../../components/title';
import {
    basicUsage,
    customUsage,
    iconUsage
} from './codeString';
import apiData from './api';
import CheckCircleF from "@para-ui/icons/CheckCircleF";
import CloseCircleF from "@para-ui/icons/CloseCircleF";
import './index.scss';

//状态
const ParaStatus: FunctionComponent = () => {

    return (
        <div className={'paraui-status-demo'}>
            <NavTitle name={'状态'}>代码演示</NavTitle>
            <CodeBox components={{Status,CheckCircleF,CloseCircleF}} code={basicUsage} title={'基本用法'} description={'基本用法'}>
                <Status text={'信息'} status={'info'}/>
                <br/>
                <Status text={'成功'} status={'success'}/>
                <br/>
                <Status text={'警告'} status={'warning'}/>
                <br/>
                <Status text={'失败'} status={'error'}/>
                <br/>
                <Status text={'完成'} status={'completed'}/>
            </CodeBox>
            <CodeBox components={{Status,CheckCircleF,CloseCircleF}} code={iconUsage} title={'图标用法'} description={'图标用法'}>
                <Status text={'已成功'} icon={<CheckCircleF/>}/>
                <br/>
                <Status text={'失败了'} icon={<CloseCircleF/>}/>
                <br/>
                <Status text={'成功了'} icon={'success'}/>
                <br/>
                <Status text={'失败了'} icon={'error'}/>
            </CodeBox>
            <CodeBox components={{Status,CheckCircleF,CloseCircleF}} code={customUsage} title={'自定义颜色'} description={'自定义颜色传入color，背景色自动适配'}>
                <Status text={'已成功'} color='red' />
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaStatus;
