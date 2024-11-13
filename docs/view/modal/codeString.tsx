export const basicModal = `
import Modal from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const [openSize, setOpenSize] = React.useState<boolean>('');

const showModal = (size) => {
    setOpenSize(size);
};

const handleOk = () => {
    setOpenSize('');
};

const handleCancel = () => {
    setOpenSize('');
};

return(
<>
<Button style={{marginRight: 20}} onClick={()=>showModal('sm')}>
    小
</Button>
<Button style={{marginRight: 20}}  onClick={()=>showModal('md')}>
    中
</Button>
<Button style={{marginRight: 20}} onClick={()=>showModal('lg')}>
    大
</Button>
<Modal size={openSize} open={!!openSize} title={'Basic Modal'} onCancel={handleCancel} onOk={handleOk}>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
</Modal>
</>)`
export const customModalWH = `
import Modal from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showModal = (size) => {
    setOpen(true);
};

const handleOk = () => {
    setOpen(false);
};

const handleCancel = () => {
    setOpen(false);
};

return(
<>
<Button style={{marginRight: 20}} onClick={showModal}>
    设置内容区宽400px、高400px
</Button>
<Modal contentWidth={"400px"} contentHeight={"400px"} open={open} title={'自定义宽高'} onCancel={handleCancel} onOk={handleOk}>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
</Modal>
</>)`

export const noMaskModal = `
import Modal from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showModal = () => {
    setOpen(true);
};

const handleOk = () => {
    setOpen(false);
};

const handleCancel = () => {
    setOpen(false);
};

return(
<>
<Button onClick={showModal}>
    Open Modal
</Button>
<Modal mask={false} open={open} title={'Basic Modal'} onCancel={handleCancel} onOk={handleOk}>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
</Modal>
</>)`
export const customHeader = `
import Modal from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showModal = () => {
    setOpen(true);
};

const handleOk = () => {
    setOpen(false);
};

const handleCancel = () => {
    setOpen(false);
};

return(
<>
<Button onClick={showModal}>
    Custom Header
</Button>
<Modal open={open} header={<h3>自定义页头</h3>} onCancel={handleCancel} onOk={handleOk}>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
</Modal>
</>)`
export const customFooter = `
import Modal from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showModal = () => {
    setOpen(true);
};

const handleOk = () => {
    setOpen(false);
};

const handleCancel = () => {
    setOpen(false);
};

return(
<>
<Button onClick={showModal}>
    Custom Footer
</Button>
<Modal open={open}
       title={'自定义页脚'}
       actions={<div><Button size={'medium'} onClick={handleOk}>自定义页脚</Button></div>}
       // actions={(btns: React.ReactNode[]) => {
       //     btns.unshift(<Button size={'small'}>自定义</Button>);
       //     return btns;
       // }}
       onCancel={handleCancel}
       onOk={handleOk}>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
</Modal>
</>)`
export const actionBtnText = `
import Modal from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const [open, setOpen] = React.useState<boolean>(false);

const showModal = () => {
    setOpen(true);
};

const handleOk = () => {
    setOpen(false);
};

const handleCancel = () => {
    setOpen(false);
};

return(
<>
<Button onClick={showModal}>
    Custom Button Text
</Button>
<Modal open={open}
       title={'自定义按钮文字'}
       okText={'confirm'}
       cancelText={'cancel'}
       onCancel={handleCancel}
       onOk={handleOk}>
    <p>Some contents...</p>
    <p>Some contents...</p>
    <p>Some contents...</p>
</Modal>
</>)`
export const confirmCode = `
import {Confirm} from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const info = () => {
    Confirm.info({
        title: 'This is a info message',
        content: (
            <div>
                <p>some messages...some messages...</p>
                <p>some messages...some messages...</p>
            </div>
        ),
        onOk() {
        },
        onCancel() {
        }
    });
};

const success = () => {
    Confirm.success('some messages...some messages...', () => {
        console.log(':::success ok');
    });
};

const warn = () => {
    Confirm.warn({
        title: 'This is a warn message',
        content: 'some messages...some messages...',
        showCancel: false,
        okText: '我知道了'
    });
};

const error = () => {
    Confirm.error({
        title: 'This is an error message',
        content: 'some messages...some messages...',
        closable: true
    });
};

const warnWithPromise = async () => {
    const result = await Confirm.warn({
        title: 'This is a warn with promise message',
        content: 'some messages...some messages...',
    });
    console.log('warnWithPromise:::', result);
};

return(
<>
    <div className='confirm-code'>
    <Button onClick={info}>Info</Button>
    <Button onClick={success}>Success</Button>
    <Button onClick={warn}>Warn</Button>
    <Button onClick={error}>Error</Button>
    <Button onClick={warnWithPromise}>Warn with Promise</Button>
    </div>
</>)`
export const confirmDestroyCode = `
import {Confirm} from '@para-ui/core/Modal';
import Button from '@para-ui/core/Button';

const showConfirm = () => {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            Confirm.warn({
                title: '全部销毁',
                content: <Button variant={'outlined'} onClick={() => destroyAll()}>Click to destroy all</Button>
            });
        }, i * 500)
    }
};

const showConfirmWithUUID = () => {
    let uuid: string = '123456';
    Confirm.warn({
        title: '销毁实例',
        uuid: uuid,
        content: <Button variant={'outlined'} onClick={() => destroyAll(uuid)}>Destroy self</Button>
    });
};

const destroyAll = (uuid?: string) => {
    // 注释此文档里写此句会报React找不到；项目上可写
    // Confirm.destroyAll?.(uuid);
};

return(
    <>
    <div className='confirm-code'>
        <Button onClick={showConfirm}>Destroy All</Button>
        <Button onClick={showConfirmWithUUID}>Destroy Self</Button>
    </div>
</>)`
