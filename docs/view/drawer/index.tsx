import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Drawer from 'src/Drawer';
import Button from 'src/Button';
import RadioGroup from 'src/RadioGroup';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicDrawer, drawerPlace, drawerWithTitle, drawerRenderDom} from './codeString';
import apiData from './api';
import './index.scss';

//drawer
const ParaDrawer: FunctionComponent = () => {
    const [open, setOpen] = React.useState<boolean>(false);
    const [visible, setVisible] = React.useState<boolean>(false);
    const [vTitle, setVtitle] = React.useState<boolean>(false);
    const [place, setPlace] = React.useState<any>('right');
    const [vDom, setVdom] = React.useState<boolean>(false);

    const showDrawer = () => {
        setOpen(true);
    };

    const onClose = () => {
        setOpen(false);
    };

    const showDrawerWithTitle = () => {
        setVtitle(true);
    };

    const onCloseWithTitle = () => {
        setVtitle(false);
    };
    const showDrawerWithPlace = () => {
        setVisible(true);
    };

    const onCloseWithPlace = () => {
        setVisible(false);
    };

    const onRadioChange = (val: string) => {
        setPlace(val);
    };

    return (
        <div className={'paraui-drawer-demo'}>
            <Title name={'抽屉'}>代码演示</Title>
            <CodeBox code={basicDrawer} title={'基础抽屉'} description={'基础抽屉，点击触发按钮抽屉从右滑出，点击遮罩区关闭。'}>
                <Button onClick={showDrawer}>
                    Open
                </Button>
                <Drawer onClose={onClose}
                        open={open}
                        destroyOnClose={true}
                >
                    <section style={{padding: 24}}>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </section>
                </Drawer>
            </CodeBox>
            <CodeBox code={drawerWithTitle} title={'标题和额外操作'}
                     description={'带有标题和额外操作的抽屉。title 属性自定义标题，extra 属性可自定义右侧操作栏。'}>
                <Button onClick={showDrawerWithTitle}>
                    Open
                </Button>
                <Drawer onClose={onCloseWithTitle}
                        open={vTitle}
                        title={'标题'}
                        footer={123}
                        onOk={onCloseWithTitle}
                        onCancel={onCloseWithTitle}
                    // extra={<>操作栏</>}
                >
                    <section style={{padding: 24}}>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </section>
                </Drawer>
            </CodeBox>
            <CodeBox code={drawerRenderDom} title={'渲染在当前 DOM'}
                     description={'渲染在当前 dom 里。自定义容器，查看 getContainer。'}>
                <section className="drawer-render-current-wrapper">
                    <Button onClick={() => setVdom(true)}>
                        Open
                    </Button>
                    <Drawer
                        open={vDom}
                        onClose={() => setVdom(false)}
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
                </section>
            </CodeBox>
            <CodeBox code={drawerPlace} title={'自定义位置'} description={'自定义位置，点击触发按钮抽屉从相应的位置滑出，点击遮罩区关闭。'}>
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
                <br/>
                <Button onClick={showDrawerWithPlace}>
                    Open
                </Button>
                <Drawer placement={place}
                        onClose={onCloseWithPlace}
                        open={visible}
                >
                    <section style={{padding: 24}}>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </section>
                </Drawer>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaDrawer;
