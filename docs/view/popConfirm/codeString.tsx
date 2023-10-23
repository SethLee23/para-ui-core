export const basicPopConfirm = `
import PopConfirm from '@para-ui/core/PopConfirm';
import Button from '@para-ui/core/Button';

const handleOk = () => {
    console.log(':::ok');
};

const handleCancel = () => {
    console.log(':::cancel');
};

return(
    <>
        <PopConfirm
            title={'Delete the task'}
            content={'Are you sure to delete this task？'}
            description={'Are you really sure？'}
            placement={'top'}
            onOk={handleOk}
            onCancel={handleCancel}
        >
            <Button variant="outlined">删除</Button>
        </PopConfirm>
    </>
)`
export const popConfirmDanger = `
import PopConfirm from '@para-ui/core/PopConfirm';
import Button from '@para-ui/core/Button';

const handleOk = () => {
    console.log(':::ok');
};

const handleCancel = () => {
    console.log(':::cancel');
};

return(
    <>
        <PopConfirm
            title={'Delete the task'}
            content={'Are you sure to delete this task？'}
            okButtonDanger
            placement={'top'}
            onOk={handleOk}
            onCancel={handleCancel}
        >
            <Button variant="outlined">删除</Button>
        </PopConfirm>
    </>
)`
export const popConfirmCountdown = `
import PopConfirm from '@para-ui/core/PopConfirm';
import Button from '@para-ui/core/Button';

const handleOk = () => {
    console.log(':::ok');
};

const handleCancel = () => {
    console.log(':::cancel');
};

const handleCountdownFinish = () => {
  console.log(':::countdownFinish');
};

return(
    <>
        <PopConfirm
            title={'Delete the task'}
            content={'Are you sure to delete this task？'}
            okButtonDanger
            countdown
            countdownTime={3}
            placement={'top'}
            onOk={handleOk}
            onCancel={handleCancel}
            onCountdownFinish={handleCountdownFinish}
        >
            <Button variant="outlined">删除</Button>
        </PopConfirm>
    </>
)`
export const popConfirmCode = `
import PopConfirm from '@para-ui/core/PopConfirm';
import Button from '@para-ui/core/Button';

const handleOk = () => {
    console.log(':::ok');
};

const handleCancel = () => {
    console.log(':::cancel');
};

return(
    <>
    <section className={'popConfirm-code'}>
    <div>
    <PopConfirm title={'are you sure to delete this task？'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'top-start'}
                        type={'warning'}
            >
                <Button variant="outlined">top-start</Button>
            </PopConfirm>
            <PopConfirm title={'are you sure to delete this task？'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'top'}
                        type={'success'}
            >
                <Button variant="outlined">top</Button>
            </PopConfirm>
            <PopConfirm content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'top-end'}
                        type={'info'}
            >
                <Button variant="outlined">top-end</Button>
            </PopConfirm>
        </div>
        <div>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'left-start'}
                        type={'error'}
            >
                <Button variant="outlined">left-start</Button>
            </PopConfirm>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'left'}
            >
                <Button variant="outlined">left</Button>
            </PopConfirm>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'left-end'}
            >
                <Button variant="outlined">left-end</Button>
            </PopConfirm>
        </div>
        <div>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'right-start'}
            >
                <Button variant="outlined">right-start</Button>
            </PopConfirm>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'right'}
            >
                <Button variant="outlined">right</Button>
            </PopConfirm>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'right-end'}
            >
                <Button variant="outlined">right-end</Button>
            </PopConfirm>
        </div>
        <div>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'bottom-start'}
            >
                <Button variant="outlined">bottom-start</Button>
            </PopConfirm>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'bottom'}
            >
                <Button variant="outlined">bottom</Button>
            </PopConfirm>
            <PopConfirm title={'are you sure to delete this task？'}
                        content={'Are you sure to delete this task?'}
                        onOk={handleOk}
                        onCancel={handleCancel}
                        placement={'bottom-end'}
            >
                <Button variant="outlined">bottom-end</Button>
            </PopConfirm>
        </div>
    </section>
</>
)`
export const i18nPopConfirm = `
import PopConfirm from '@para-ui/core/PopConfirm';
import Button from '@para-ui/core/Button';

const handleOk = () => {
    console.log(':::ok');
};

const handleCancel = () => {
    console.log(':::cancel');
};

return(
<>
<PopConfirm
    title={'are you sure？'}
    placement={'top'}
    onOk={handleOk}
    onCancel={handleCancel}
    okText={'yes'}
    cancelText={'no'}
>
    <Button variant="outlined">删除</Button>
</PopConfirm>
</>)`
export const controlPopConfirm = `
import PopConfirm from '@para-ui/core/PopConfirm';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState(false);

return(
    <>
        <PopConfirm
            title={'are you sure？'}
            placement={'top'}
            controllable={true}
            open={open}
            onOk={() => setOpen(false)}
            onCancel={() => setOpen(false)}
        >
            <Button variant="outlined" onClick={() => setOpen(!open)}>可控</Button>
        </PopConfirm>
    </>
)`