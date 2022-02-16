import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Modal from 'src/Modal';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {SketchCode,} from './codeString';
import apiData from './api';
import './index.scss';

//modal
const ParaModal: FunctionComponent = () => {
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

    return (
        <div className={'paraui-modal-demo'}>
            <Title name={'对话框'}>代码演示</Title>
            <CodeBox code={SketchCode} title={'基本'} description={'最简单的用法。'}>
                <Button onClick={showModal}>
                    Open Modal
                </Button>
                <Modal open={open} title={'Basic Modal'} onCancel={handleCancel} onOk={handleOk}>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                </Modal>
            </CodeBox>
            <CodeBox code={SketchCode} title={'基本'} description={'最简单的用法。'}>
                <Button onClick={showModal}>
                    Open Modal
                </Button>
                <Modal open={open} title={'Basic Modal'} onCancel={handleCancel} onOk={handleOk}>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                    <p>Some contents...</p>
                </Modal>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaModal;
