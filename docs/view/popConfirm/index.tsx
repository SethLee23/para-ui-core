import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import PopConfirm from 'src/PopConfirm';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicPopConfirm,
    controlPopConfirm,
    popConfirmCode,
    popConfirmDanger,
    popConfirmCountdown
} from './codeString';
import apiData from './api';
import Badge from '../../components/badge';

import './index.scss';

//popConfirm
const ParaPopConfirm: FunctionComponent = () => {
    const [open, setOpen] = React.useState(false);

    const handleOk = () => {
        console.log(':::ok');
    };

    const handleCancel = () => {
        console.log(':::cancel');
    };

    const handleCountdownFinish = () => {
        console.log(':::countdownFinish');
    };

    return (
        <div className={'paraui-popConfirm-demo'}>
            <Title
                name={'气泡确认框'}
                badge={
                    <Badge
                        content={'rc-tooltip'}
                        link={'https://www.npmjs.com/package/rc-tooltip'}
                    />
                }
            >
                代码演示
            </Title>
            <CodeBox
                components={{ PopConfirm, Button }}
                code={basicPopConfirm}
                title={'基本'}
                description={'最简单用法。'}
            >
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
            </CodeBox>
            <CodeBox
                components={{ PopConfirm, Button }}
                code={popConfirmDanger}
                title={'确认按钮高危状态'}
                description={'确认按钮为高危样式，警示用户操作需谨慎。'}
            >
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
            </CodeBox>
            <CodeBox
                code={popConfirmCountdown}
                components={{ PopConfirm, Button }}
                title={'确认按钮倒计时状态'}
                description={'确认按钮展示倒计时时间，倒计时进行时按钮为禁用，倒计时完成后解除禁用。'}
            >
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
            </CodeBox>
            <CodeBox
                components={{ PopConfirm, Button }}
                code={controlPopConfirm}
                title={'可控'}
                description={'可控显示或隐藏。'}
            >
                <PopConfirm
                    title={'are you sure？'}
                    placement={'top'}
                    controllable={true}
                    open={open}
                    onOk={() => setOpen(false)}
                    onCancel={() => setOpen(false)}
                >
                    <Button
                        variant="outlined"
                        onClick={() => setOpen(!open)}
                    >
                        可控
                    </Button>
                </PopConfirm>
            </CodeBox>
            <CodeBox
                components={{ PopConfirm, Button }}
                code={popConfirmCode}
                title={'气泡确认框'}
                description={'气泡确认框所有用法。'}
            >
                <section className={'popConfirm-code'}>
                    <div>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'top-start'}
                            type={'warning'}
                        >
                            <Button variant="outlined">top-start</Button>
                        </PopConfirm>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'top'}
                            type={'success'}
                            showCancel={false}
                        >
                            <Button variant="outlined">top</Button>
                        </PopConfirm>
                        <PopConfirm
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'top-end'}
                            type={'info'}
                        >
                            <Button variant="outlined">top-end</Button>
                        </PopConfirm>
                    </div>
                    <div>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'left-start'}
                            type={'error'}
                        >
                            <Button variant="outlined">left-start</Button>
                        </PopConfirm>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'left'}
                        >
                            <Button variant="outlined">left</Button>
                        </PopConfirm>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'left-end'}
                        >
                            <Button variant="outlined">left-end</Button>
                        </PopConfirm>
                    </div>
                    <div>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'right-start'}
                        >
                            <Button variant="outlined">right-start</Button>
                        </PopConfirm>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'right'}
                        >
                            <Button variant="outlined">right</Button>
                        </PopConfirm>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'right-end'}
                        >
                            <Button variant="outlined">right-end</Button>
                        </PopConfirm>
                    </div>
                    <div>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'bottom-start'}
                        >
                            <Button variant="outlined">bottom-start</Button>
                        </PopConfirm>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'bottom'}
                        >
                            <Button variant="outlined">bottom</Button>
                        </PopConfirm>
                        <PopConfirm
                            title={'are you sure to delete this task？'}
                            content={'Are you sure to delete this task?'}
                            onOk={handleOk}
                            onCancel={handleCancel}
                            placement={'bottom-end'}
                        >
                            <Button variant="outlined">bottom-end</Button>
                        </PopConfirm>
                    </div>
                </section>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaPopConfirm;
