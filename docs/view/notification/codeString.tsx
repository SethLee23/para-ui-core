/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicNotifi = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openNotification = () => {
    Notification.info({
        message: '这是标题',
        description: '这是内容文案，这是内容文案这是内容文案这是内容文案',
        onClick: () => {
            console.log('Notification Clicked!');
        }
    });
};

return(
    <>
        <Button onClick={openNotification}>
        通知提醒框
        </Button>
    </>
)
`;

export const notificationWithIcon = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openNotificationWithIcon = (type: 'success' | 'warning' | 'error' | 'info') => {
    Notification[type]({
        message: '这是标题',
        description: '这是内容文案，这是内容文案这是内容文案这是内容文案'
    });
};

return(
    <>
        <section className={'notification-code'}>
            <Button onClick={() => openNotificationWithIcon('success')}>成功</Button>
            <Button onClick={() => openNotificationWithIcon('info')}>信息</Button>
            <Button onClick={() => openNotificationWithIcon('warning')}>警告</Button>
            <Button onClick={() => openNotificationWithIcon('error')}>错误</Button>
        </section>
    </>
)
`;

export const notificationWithoutClose = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openNotificationWithoutClose = (type: 'success' | 'warning' | 'error' | 'info') => {
    Notification[type]({
       message:  <div style={{fontWeight: 'normal'}}>系统正在删除您选择的内容，您可到【我的批量】中查看结果。<Button style={{ height: '20px' }} variant="outlined">前往查看</Button></div>,
       style: { width: '440px', padding: '12px 20px' },
       closeIcon: null,
       // duration: 0
   });
}


return(
    <>
        <Button onClick={() => openNotificationWithoutClose('success')}>不带关闭图标/自定义样式</Button>
    </>
)
`

export const customBtnNotifi = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openCustomNotification = () => {
    const key = \`open\${Date.now()}\`;
    const btn = (
        <Button size="small" onClick={() => Notification.close(key)}>
            Confirm
        </Button>
    );
    Notification.info({
        message: '这是标题',
        description: '这是内容文案，这是内容文案这是内容文案这是内容文案',
        btn,
        key
    });
};

return(
    <>
        <Button onClick={openCustomNotification}>
        通知提醒框
        </Button>
    </>
)
`;

export const placementNotifi = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openCustomNotification = (placement) => {
    Notification.info({
        message: '这是标题',
        description: '这是内容文案，这是内容文案这是内容文案这是内容文案',
        placement
    });
};

return(
    <>
        <section className={'notification-code'}>
            <Button onClick={() => openCustomNotification('topLeft')}>左上</Button>
            <Button onClick={() => openCustomNotification('topRight')}>右上</Button>
            <Button onClick={() => openCustomNotification('bottomLeft')}>左下</Button>
            <Button onClick={() => openCustomNotification('bottomRight')}>右下</Button>
        </section>
    </>
)
`;

export const updatableNotifi = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openNotificationByKey = () => {
    const key = 'updatable';
    Notification.info({
        key,
        message: '这是标题',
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

return(
    <>
        <Button onClick={openNotificationByKey}>
        通知提醒框
        </Button>
    </>
)
`;


