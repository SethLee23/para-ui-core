import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Modal, {Confirm} from 'src/Modal';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicModal,
    customHeader,
    customFooter,
    actionBtnText,
    confirmCode,
    confirmDestroyCode,
    noMaskModal, customModalWH
} from './codeString';
import apiData from './api';
import './index.scss';

//modal
const ParaModal: FunctionComponent = () => {
    const [open, setOpen] = React.useState<boolean>(false);
    const [openH, setOpenH] = React.useState<boolean>(false);
    const [openF, setOpenF] = React.useState<boolean>(false);
    const [openBtn, setOpenBtn] = React.useState<boolean>(false);
    const [openMask, setOpenMask] = React.useState<boolean>(false);

    const showModal = () => {
        setOpen(true);
    };
    const showModalH = () => {
        setOpenH(true)
    };
    const showModalF = () => {
        setOpenF(true)
    };
    const showModalBtn = () => {
        setOpenBtn(true)
    };
    const handleActions = () => {
        setOpen(false);
    };
    const handleActionsH = () => {
        setOpenH(false);
    };
    const handleActionsF = () => {
        setOpenF(false);
    };
    const handleActionsBtn = () => {
        setOpenBtn(false);
    };
    const Actions: FunctionComponent = () => {
        const [test, setTest] = React.useState<string>('我知道了5s');
        let time = 5;
        React.useEffect(() => {
            let timer = setInterval(() => {
                if (time === 1) {
                    clearInterval(timer);
                    Confirm.destroyAll?.('test123');
                    return;
                }
                setTest('我知道了' + --time + 's');
            }, 1000);

            return () => {
                clearInterval(timer);
            }
        }, []);

        return (
            <Button variant={'contained'}
                    size={'small'}
                    onClick={() => {
                        Confirm.destroyAll?.('test123')
                    }}
            >
                {test}
            </Button>
        );
    }
    const info = () => {
        Confirm.info({
            title: 'This is a info message',
            uuid: 'test123',
            content: (
                <div>
                    <p>some messages...some messages...</p>
                    <p>some messages...some messages...</p>
                </div>
            ),
            onOk() {
            },
            onCancel() {
            },
            actions: <Actions/>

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
        Confirm.destroyAll?.(uuid);
    };

    return (
        <div className={'paraui-modal-demo'}>
            <Title name={'对话框'}>代码演示</Title>
            <CodeBox components={{Button,Modal,Confirm}} code={basicModal} title={'基本'} description={'最简单的用法。'}>
                <Button onClick={showModal}>
                    Open Modal
                </Button>
                <Modal visible={open} title={'基本对话框'}
                         onCancel={handleActions} onOk={handleActions}>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                </Modal>
            </CodeBox>
            <CodeBox components={{Button,Modal,Confirm}} code={customModalWH} title={'自定义对话框内容区宽高'} description={'通过contentHeight和contentWidth设置对话框内容区宽高'}>
            </CodeBox>
            <CodeBox components={{Button,Modal,Confirm}} code={noMaskModal} title={'无遮罩'} description={'不含遮罩层。'}>
                <Button onClick={() => setOpenMask(!openMask)}>
                    Open Modal
                </Button>
                <Modal
                         mask={false}
                         visible={openMask} title={'不含遮罩层'}
                         onCancel={() => setOpenMask(false)}
                         onOk={() => setOpenMask(true)}>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p><p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                </Modal>
            </CodeBox>
            <CodeBox components={{Button,Modal,Confirm}} code={customHeader} title={'自定义页头'} description={'header 属性可以自定义页头。hideHeader=true 属性可以隐藏页头。'}>
                <Button onClick={showModalH}>
                    Custom Header
                </Button>
                <Modal open={openH} header={<h3>自定义页头</h3>} onCancel={handleActionsH} onOk={handleActionsH}>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                </Modal>
            </CodeBox>
            <CodeBox components={{Button,Modal}} code={customFooter} title={'自定义页脚'} description={`actions 属性可以自定义页脚。showActions=false 属性可以隐藏页脚。
                actions 函数用法 (buttons: ReactNode[]) => ReactNode[]`}>
                <Button onClick={showModalF}>
                    Custom Footer
                </Button>
                <Modal open={openF}
                       title={'自定义页脚'}
                       actions={<div><Button size={'medium'} onClick={handleActionsF}>自定义页脚</Button></div>}
                    // actions={(btns: React.ReactNode[]) => {
                    //     btns.unshift(<Button size={'small'}>自定义</Button>);
                    //     return btns;
                    // }}
                       onCancel={handleActionsF}
                       onOk={handleActionsF}>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                </Modal>
            </CodeBox>
            <CodeBox components={{Button,Modal,Confirm}} code={actionBtnText} title={'自定义按钮文字或属性'} description={'设置 okText 与 cancelText 以自定义按钮文字。' +
            '传入 okButtonProps 和 cancelButtonProps 可分别自定义确定按钮和取消按钮的 props'}>
                <Button onClick={showModalBtn}>
                    Custom Button Text or Props
                </Button>
                <Modal open={openBtn}
                       title={'自定义按钮文字或属性'}
                       okText={'confirm'}
                       cancelText={'cancel'}
                       onCancel={handleActionsBtn}
                       onOk={handleActionsBtn}>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                </Modal>
            </CodeBox>
            {/*<CodeBox components={{Button,Modal,Confirm}} code={confirmCode} title={'确认对话框'} description={'提供 info、success、warn、error 四种类型确认对话框'}>*/}
            {/*    <section className={'confirm-code'}>*/}
            {/*        <Button onClick={info}>Info</Button>*/}
            {/*        <Button onClick={success}>Success</Button>*/}
            {/*        <Button onClick={warn}>Warn</Button>*/}
            {/*        <Button onClick={error}>Error</Button>*/}
            {/*        <Button onClick={warnWithPromise}>Warn with Promise</Button>*/}
            {/*    </section>*/}
            {/*</CodeBox>*/}
            {/*<CodeBox components={{Button,Modal,Confirm}} code={confirmDestroyCode} title={'销毁确认对话框'} description={'使用 Confirm.destroyAll() 可以销毁弹出的确认框。config 传入uuid 唯一标识，可以使用 Confirm.destroyAll(uuid) 销毁对应的确认框。'}>*/}
            {/*    <section className={'confirm-code'}>*/}
            {/*        <Button onClick={showConfirm}>Destroy All</Button>*/}
            {/*        <Button onClick={showConfirmWithUUID}>Destroy Self</Button>*/}
            {/*    </section>*/}
            {/*</CodeBox>*/}
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaModal;
