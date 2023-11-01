import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Notification from 'src/Notification';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicNotifi,
    notificationWithIcon,
    customBtnNotifi,
    placementNotifi,
    updatableNotifi,
    notificationWithoutClose
} from './codeString';
import apiData, {configApiData} from './api';
import './index.scss';

//notification
const ParaNotification: FunctionComponent = () => {

    const openNotification = () => {
        Notification.info({
            message: 'Notification Title',
            description: 'This is the content of the notification.',
            onClick: () => {
                console.log('Notification Clicked!');
            }
        });
    };

    const openNotificationWithIcon = (type: 'success' | 'warning' | 'error' | 'info') => {
        console.log()
        Notification[type]({
            message: 'Notification Title',
            description: 'This is the content of the notification.'
        });
    };

    const openNotificationWithoutClose = (type: 'success' | 'warning' | 'error' | 'info') => {
        Notification[type]({
            message:  <div style={{fontWeight: 'normal'}}><span>系统正在删除您选择的内容，您可到【我的批量】中查看结果。</span><Button style={{ height: '28px', marginLeft: '24px', position: 'absolute', top: '50%', transform: 'translate(0, -50%)' }} variant="outlined">前往查看</Button></div>,
            style: { width: '620px', padding: '12px 20px' },
            closeIcon: null,
            duration: null
        });
    }

    const openCustomNotification = () => {
        const key = `open${Date.now()}`;
        const btn = (
            <Button size="small" onClick={() => Notification.close(key)}>
                Confirm
            </Button>
        );
        Notification.info({
            message: 'Notification Title',
            description: 'This is the content of the notification.',
            btn,
            key
        });
    };

    const openPlacement = (placement: any) => () => {
        Notification.info?.({
            message: `Notification ${placement}`,
            description:
                'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
            placement
        });
    };

    const openNotificationByKey = () => {
        const key = 'updatable';
        Notification.info({
            key,
            message: 'Notification Title',
            description: 'description.',
        });
        setTimeout(() => {
            Notification.info({
                key,
                message: 'New Title',
                description: 'New description.',
            });
        }, 1000);
    };

    return (
        <div className={'paraui-notification-demo'}>
            <Title name={'通知提醒框'}>代码演示</Title>
            <CodeBox components={{Notification,Button}} code={basicNotifi} title={'基本'} description={'最简单的用法，5 秒后自动关闭。'}>
                <Button onClick={openNotification}>
                    Open the notification
                </Button>
            </CodeBox>
            <CodeBox components={{Notification,Button}} code={notificationWithoutClose} title={'不带关闭图标/自定义样式'} description={'不带关闭图标/自定义样式。'}>
                <section className={'notification-code'}>
                    <Button onClick={() => openNotificationWithoutClose('success')}>不带关闭图标/自定义样式</Button>
                </section>
            </CodeBox>
            <CodeBox components={{Notification,Button}} code={notificationWithIcon} title={'带有图标'} description={'通知提醒框左侧有图标。'}>
                <section className={'notification-code'}>
                    <Button onClick={() => openNotificationWithIcon('success')}>Success</Button>
                    <Button onClick={() => openNotificationWithIcon('info')}>Info</Button>
                    <Button onClick={() => openNotificationWithIcon('warning')}>Warning</Button>
                    <Button onClick={() => openNotificationWithIcon('error')}>Error</Button>
                </section>
            </CodeBox>
            <CodeBox components={{Notification,Button}} code={customBtnNotifi} title={'自定义按钮'} description={'自定义关闭按钮的样式和文字。'}>
                <Button onClick={openCustomNotification}>
                    Open the notification
                </Button>
            </CodeBox>
            <CodeBox components={{Notification,Button,React}} code={placementNotifi} title={'位置'} description={'通知从右上角、右下角、左下角、左上角弹出。'}>
                <section className={'notification-code'}>
                    <Button onClick={openPlacement('topLeft')}>topLeft</Button>
                    <Button onClick={openPlacement('topRight')}>topRight</Button>
                    <Button onClick={openPlacement('bottomLeft')}>bottomLeft</Button>
                    <Button onClick={openPlacement('bottomRight')}>bottomRight</Button>
                </section>
            </CodeBox>
            {/* <CodeBox components={{Notification,Button}} code={updatableNotifi} title={'更新消息内容'} description={'可以通过唯一的 key 来更新内容。'}>
                <Button onClick={openNotificationByKey}>
                    Open the notification
                </Button>
            </CodeBox> */}
            <APITable data={apiData}/>
            <APITable data={configApiData} showApi={false} subTitle={'全局配置参数'}/>
        </div>
    );
};

export default ParaNotification;
