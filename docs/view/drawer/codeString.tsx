/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicDrawer = `
import Drawer from '@para-ui/core/Drawer';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showDrawer = () => {
    setOpen(true);
};

const onClose = () => {
    setOpen(false);
};

<Button onClick={showDrawer}>
    Open
</Button>
<Drawer onClose={onClose}
        open={open}
>
    <section style={{padding: 24}}>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
    </section>
</Drawer>
`;

export const drawerWithTitle = `
import Drawer from '@para-ui/core/Drawer';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showDrawer = () => {
    setOpen(true);
};

const onClose = () => {
    setOpen(false);
};

<Button onClick={showDrawer}>
    Open
</Button>
<Drawer onClose={onClose}
        open={open}
        title={'标题'}
        onOk={onClose}
        onCancel={onClose}
        // extra={<>操作栏</>}
>
    <section style={{padding: 24}}>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
    </section>
</Drawer>
`;

export const drawerRenderDom = `
import Drawer from '@para-ui/core/Drawer';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showDrawer = () => {
    setOpen(true);
};

const onClose = () => {
    setOpen(false);
};

<Button onClick={showDrawer}>
    Open
</Button>
<Drawer
    open={open}
    onClose={onClose}
    getContainer={false}
    style={{position: 'absolute'}}
    destroyOnClose={true}
>
    <section style={{padding: 24}}>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
    </section>
</Drawer>
`;

export const drawerPlace = `
import Drawer from '@para-ui/core/Drawer';
import RadioGroup from '@para-ui/core/RadioGroup';
import Button from '@para-ui/core/Button';

const [visible, setVisible] = React.useState<boolean>(false);
const [place, setPlace] = React.useState<any>('right');

const showDrawerWithPlace = () => {
    setVisible(true);
};

const onCloseWithPlace = () => {
    setVisible(false);
};

const onRadioChange = (val: string) => {
    setPlace(val);
};

<RadioGroup
    list={[
        {
            label: 'top',
            name: 'top'
        },
        {
            label: 'bottom',
            name: 'bottom'
        },
        {
            label: 'left',
            name: 'left'
        },
        {
            label: 'right',
            name: 'right'
        }
    ]}
    onChange={onRadioChange}
    value={place}
/>
<Button onClick={showDrawerWithPlace}>
    Open
</Button>
<Drawer placement={place}
        onClose={onCloseWithPlace}
        open={visible}
>
    <section style={{padding: 24}}>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
    </section>
</Drawer>
`;

