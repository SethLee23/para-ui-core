export const basicPopover = `
import Popover from '@para-ui/core/Popover';
import Button from '@para-ui/core/Button';

const content = (
    <div style={{width: '200px', padding: '16px 20px'}}>
        <p>Content</p>
        <p>Content</p>
    </div>
);

return(
<>
<div className={'paraui-popover-demo'}>
<Popover content={content} trigger={'hover'}>
    <Button variant={'outlined'}>Hover me</Button>
</Popover>
</div>
</>)`
export const triggerPopover = `
import Popover from '@para-ui/core/Popover';
import Button from '@para-ui/core/Button';

const content = (
    <div style={{width: '200px', padding: '16px 20px'}}>
        <p>Content</p>
        <p>Content</p>
    </div>
);
return(
    <>
<div className={'paraui-popover-demo'}>
<Popover content={content} title="Title" trigger="hover">
        <Button variant={'outlined'}>Hover me</Button>
    </Popover>
    <Popover content={content} title="Title" trigger="focus">
        <Button variant={'outlined'}>Focus me</Button>
    </Popover>
    <Popover content={content} title="Title" trigger="click">
        <Button variant={'outlined'}>Click me</Button>
    </Popover>
</div>
</>)`
export const placementPopover = `
import Popover from '@para-ui/core/Popover';
import Button from '@para-ui/core/Button';
const content = (
    <div style={{width: '200px', padding: '16px 20px'}}>
        <p>Content</p>
        <p>Content</p>
    </div>
);
const buttonWidth = 70;

return(
<>
<div className="popover-placement">
    <div style={{marginLeft: buttonWidth, whiteSpace: 'nowrap'}}>
<Popover placement="topLeft" content={content}>
            <Button variant='outlined'>TL</Button>
        </Popover>
        <Popover placement="top" content={content}>
            <Button variant='outlined'>Top</Button>
        </Popover>
        <Popover placement="topRight" content={content}>
            <Button variant='outlined'>TR</Button>
        </Popover>
    </div>
    <div style={{width: buttonWidth, float: 'left'}}>
        <Popover placement="leftTop" content={content}>
            <Button variant='outlined'>LT</Button>
        </Popover>
        <Popover placement="left" content={content}>
            <Button variant='outlined'>Left</Button>
        </Popover>
        <Popover placement="leftBottom" content={content}>
            <Button variant='outlined'>LB</Button>
        </Popover>
    </div>
    <div style={{width: buttonWidth, marginLeft: buttonWidth * 4 + 24}}>
        <Popover placement="rightTop" content={content}>
            <Button variant='outlined'>RT</Button>
        </Popover>
        <Popover placement="right" content={content}>
            <Button variant='outlined'>Right</Button>
        </Popover>
        <Popover placement="rightBottom" content={content}>
            <Button variant='outlined'>RB</Button>
        </Popover>
    </div>
    <div style={{marginLeft: buttonWidth, clear: 'both', whiteSpace: 'nowrap'}}>
        <Popover placement="bottomLeft" content={content}>
            <Button variant='outlined'>BL</Button>
        </Popover>
        <Popover placement="bottom" content={content}>
            <Button variant='outlined'>Bottom</Button>
        </Popover>
        <Popover placement="bottomRight" content={content}>
            <Button variant='outlined'>BR</Button>
        </Popover>
    </div>
</div>
</>)`
export const controlPopover = `
import Popover from '@para-ui/core/Popover';
import Button from '@para-ui/core/Button';

const [visible, setVisible] = React.useState(false);

const hide = () => {
    setVisible(false);
};

const handleVisibleChange = (vis: boolean) => {
    setVisible(vis);
};

return(
<>
<div className={'paraui-popover-demo'}>
<Popover
    content={
        <div style={{width: '200px', padding: '16px 20px'}}>
            <a onClick={hide} style={{color: '#3666d6', cursor: 'pointer'}}>Close</a>
        </div>
    }
    trigger="click"
    visible={visible}
    onVisibleChange={handleVisibleChange}
>
    <Button variant="outlined">Click me</Button>
</Popover>
</div>
</>)`