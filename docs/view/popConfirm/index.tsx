import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import PopConfirm from 'src/PopConfirm';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {SketchCode,} from './codeString';
import apiData from './api';
import './index.scss';

//popConfirm
const ParaPopConfirm: FunctionComponent = () => {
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
        <div className={'paraui-popConfirm-demo'}>
            <Title name={'气泡确认框'}>代码演示</Title>
            <CodeBox code={SketchCode} title={'基本'} description={'最简单的用法。'}>
                <Button onClick={showModal}>
                    Open Modal
                </Button>

            </CodeBox>
            <CodeBox code={SketchCode} title={'基本'} description={'最简单的用法。'}>
                <Button onClick={showModal}>
                    Open Modal
                </Button>

            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaPopConfirm;
