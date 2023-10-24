import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import {Message} from 'src/Message';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicMsg, configMsg, destroyMsg, notAutoClose} from './codeString';
import apiData, { msgTypePropsData } from './api';
import './index.scss';

//message
const ParaMessage: FunctionComponent = () => {

    /**
     * 消息提示
     * @param type 消息类型
     * @param duration 自动关闭的延时，默认2s
     */
    const showMsg = (type: 'success' | 'warn' | 'error' | 'info', duration?: number) => () => {
        Message[type]('this is a message', duration);
    };

    //消息提示，通过config配置
    const showMsgByConfig = (type: 'success' | 'warn' | 'error' | 'info') => () => {
        //config更多属性详见api
        Message[type]({
            text: 'this is a message',
            desc: 'this is a description',
            close: true
        });
    };

    const destroy = () => {
        Message.clear?.()
    };

    return (
        <div className={'paraui-message-demo'}>
            <Title name={'全局提示'}>代码演示</Title>
            <CodeBox components={{Button,Message}} code={basicMsg} title={'基本用法'} description={'信息提醒反馈，包括成功、警告、失败、信息。'}>
                <Button variant={'outlined'} onClick={showMsg('success', 5000)}>success</Button>
                <Button variant={'outlined'} onClick={showMsg('warn', 3000)}>warn</Button>
                <Button variant={'outlined'} onClick={showMsg('error')}>error</Button>
                <Button variant={'outlined'} onClick={showMsg('info')}>info</Button>
            </CodeBox>
            <CodeBox components={{Button,Message}} code={notAutoClose} title={'手动关闭'} description={'除非手动关闭，否则一直显示'}>
                <Button variant={'outlined'} onClick={showMsg('success', -1)}>success</Button>
                <Button variant={'outlined'} onClick={showMsg('warn', -1)}>warn</Button>
                <Button variant={'outlined'} onClick={showMsg('error', -1)}>error</Button>
                <Button variant={'outlined'} onClick={showMsg('info', -1)}>info</Button>
            </CodeBox>
            <CodeBox components={{Button,Message}} code={configMsg} title={'config用法'} description={'通过对象的形式传递参数'}>
                <Button variant={'outlined'} onClick={showMsgByConfig('success')}>success</Button>
                <Button variant={'outlined'} onClick={showMsgByConfig('warn')}>warn</Button>
                <Button variant={'outlined'} onClick={showMsgByConfig('error')}>error</Button>
                <Button variant={'outlined'} onClick={showMsgByConfig('info')}>info</Button>
            </CodeBox>
            <CodeBox  components={{Button,Message}} code={destroyMsg} title={'全局销毁方法'} description={'提供全局销毁方法，销毁之前所有消息'}>
                <Button variant={'outlined'} onClick={destroy}>销毁</Button>
            </CodeBox>
            <APITable data={apiData} />
            <APITable data={msgTypePropsData} subTitle='MsgTypeProps' showApi={false}/>
        </div>
    );
};

export default ParaMessage;
