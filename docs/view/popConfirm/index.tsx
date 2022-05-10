import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import PopConfirm from 'src/PopConfirm';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {popConfirmCode} from './codeString';
import apiData from './api';
import './index.scss';
import SelectInput from '@para-ui/core/SelectInput';

//popConfirm
const ParaPopConfirm: FunctionComponent = () => {

    const handleOk = () => {
        console.log(':::ok');
    };

    const handleCancel = () => {
        console.log(':::cancel');
    };
    const list1: any[] = [
        {
            label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
            value: 1
        },
        {
            label: 'casd234',
            value: 'casd234'
        },
        {
            label: 'casd434',
            value: 'casd434'
        },
    ];

    return (
        <div className={'paraui-popConfirm-demo'}>
            <Title name={'气泡确认框'}>代码演示</Title>
            <CodeBox code={popConfirmCode} title={'气泡确认框'} description={'气泡确认框所有用法。'}>
                <section className={'popConfirm-code'}>
                    <div>
                        <PopConfirm title={'are you sure to delete this task？'}
                                    content={<span>
                                        <SelectInput
                                            label="下拉输入"
                                            placeholder="请选择"
                                            list={list1}
                                            multiple={true}
                                            showSelect={false}
                                        />
                                    </span>}
                                    onOk={handleOk}
                                    onCancel={handleCancel}
                                    placement={'top-start'}
                                    type={'warning'}
                                    okText={'confirm'}
                                    cancelText={'cancel'}
                                    trigger={'hover'}
                        >
                            <Button variant="outlined">top-start</Button>
                        </PopConfirm>
                        <PopConfirm title={'are you sure to delete this task？'}
                                    onOk={handleOk}
                                    onCancel={handleCancel}
                                    placement={'top'}
                                    type={'success'}
                                    showCancel={false}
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
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaPopConfirm;
