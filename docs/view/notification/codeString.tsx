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
        message: 'Notification Title',
        description: 'This is the content of the notification.',
        onClick: () => {
            console.log('Notification Clicked!');
        }
    });
};

<Button onClick={openNotification}>
    Open the notification
</Button>
`;

export const notificationWithIcon = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openNotificationWithIcon = (type: 'success' | 'warning' | 'error' | 'info') => {
    Notification[type]({
        message: 'Notification Title',
        description: 'This is the content of the notification.'
    });
};

<Button onClick={() => openNotificationWithIcon('success')}>Success</Button>
<Button onClick={() => openNotificationWithIcon('info')}>Info</Button>
<Button onClick={() => openNotificationWithIcon('warning')}>Warning</Button>
<Button onClick={() => openNotificationWithIcon('error')}>Error</Button>
`;

export const notificationWithoutClose = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openNotificationWithoutClose = (type: 'success' | 'warning' | 'error' | 'info') => {
         Notification[type]({
            message:  <div style={{fontWeight: 'normal'}}>系统正在删除您选择的内容，您可到【我的批量】中查看结果。<Button style={{ height: '28px', marginLeft: '24px' }} variant="outlined">前往查看</Button></div>,
            style: { width: '620px', padding: '12px 20px' },
            closeIcon: null,
            // duration: 0
        });
    }
    
<Button onClick={() => openNotificationWithoutClose('success')}>不带关闭图标/自定义样式</Button>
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
        message: 'Notification Title',
        description: 'This is the content of the notification.',
        btn,
        key
    });
};

<Button onClick={openCustomNotification}>
    Open the notification
</Button>
`;

export const placementNotifi = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

const openPlacement = (placement: any) => () => {
    Notification.info?.({
        message: \`Notification \${placement}\`,
        description:
            'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
        placement,
    });
};

<Button onClick={openPlacement('topLeft')}>topLeft</Button>
<Button onClick={openPlacement('topRight')}>topRight</Button>
<Button onClick={openPlacement('bottomLeft')}>bottomLeft</Button>
<Button onClick={openPlacement('bottomRight')}>bottomRight</Button>
`;

export const updatableNotifi = `
import Notification from '@para-ui/core/Notification';
import Button from '@para-ui/core/Button';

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

<Button onClick={openNotificationByKey}>
    Open the notification
</Button>
`;


