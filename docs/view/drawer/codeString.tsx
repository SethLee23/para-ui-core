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
        title={'标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏'}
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

export const drawerWithResize = `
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
        onClose={onClose}
        open={open}
        title={'标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏'}
        onOk={onClose}
        onCancel={onClose}
        resizable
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


export const drawerMultiLevel = `
import Drawer from '@para-ui/core/Drawer';
import Button from '@para-ui/core/Button';

const [firstLevel, setFirstLevel] = React.useState(false);
const [secondLevel, setSecondLevel] = React.useState(false);

const showFirstDrawer = () => {
    setFirstLevel(true);
};

const onFirstClose = () => {
    setFirstLevel(false);
};

const showSecondDrawer = () => {
    setSecondLevel(true);
};

const onSecondClose = () => {
    setSecondLevel(false);
};

<>
    <Button onClick={showFirstDrawer}>
        Open first drawer
    </Button>
    <Drawer title="First-level drawer"
            showExtra={false}
            width={620}
            onClose={onFirstClose}
            open={firstLevel}>
        <Button onClick={showSecondDrawer}>
            Open second drawer
        </Button>
        <Drawer
            title="Second-level drawer"
            width={420}
            onClose={onSecondClose}
            open={secondLevel}
            showExtra={false}
        >
            This is two-level drawer
        </Drawer>
    </Drawer>
</>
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
        resizable
>
    <section style={{padding: 24}}>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
    </section>
</Drawer>
`;

