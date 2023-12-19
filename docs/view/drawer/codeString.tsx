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

return(
<>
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
</>)`;
export const drawerSize = `
import Drawer from '@para-ui/core/Drawer';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);
const [size, setSize] = React.useState<'small' | 'medium' | 'large'>('large');

const showDrawer = () => {
    setOpen(true);
};

const onClose = () => {
    setOpen(false);
};

return(
    <>
        <RadioGroup
            list={[
                {
                    label: 'large',
                    name: 'large'
                },
                {
                    label: 'medium',
                    name: 'medium'
                },
                {
                    label: 'small',
                    name: 'small'
                }
            ]}
            value={size}
            onChange={setSize}
        />
        <br />
        <Button onClick={showDrawer}>Open</Button>
        <Drawer
            size={size}
            open={open}
            onClose={onClose}
        >
            <section style={{padding: 24}}>
                <p>Some contents...</p>
                <p>Some contents...</p>
                <p>Some contents...</p>
            </section>
        </Drawer>
    </>
)`;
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

return(
<>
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
</>)`;
export const drawerOnlyClose = `
import Drawer from '@para-ui/core/Drawer';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showDrawer = () => {
    setOpen(true);
};

const onClose = () => {
    setOpen(false);
};

return(
<>
<Button onClick={showDrawer}>
    Open
</Button>
<Drawer 
        open={open}
        title={'标题超出隐藏'}
        okButtonProps={{
            style: { display: 'none' }
        }}
        cancelButtonProps={{
            children: '关闭'
        }}
        onOk={onClose}
        onCancel={onClose}
        onClose={onClose}
>
    <section style={{padding: 24}}>
        <p>Some contents...</p>
        <p>Some contents...</p>
        <p>Some contents...</p>
    </section>
</Drawer>
</>)`;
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

return(
<>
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
</>)`;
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

return(
<>
<section className="drawer-render-current-wrapper">
    <Button onClick={showDrawer}>
        Open
    </Button>
    <Drawer
        open={open}
        onClose={onClose}
        getContainer={false}
        style={{position: 'absolute'}}
        width={300}
        destroyOnClose={true}
    >
        <section style={{padding: 24}}>
            <p>Some contents...</p>
            <p>Some contents...</p>
            <p>Some contents...</p>
        </section>
    </Drawer>
</section>
</>)`;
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

return(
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
</>)`;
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

return(
<>
<div className='radio-group-content'>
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
</div>
<br />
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
</>)`;
