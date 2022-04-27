import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Drawer from 'src/Drawer';
import Button from 'src/Button';
import RadioGroup from 'src/RadioGroup';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicDrawer, drawerPlace, drawerWithTitle} from './codeString';
import apiData from './api';
import './index.scss';
import ComboSelect from "../../../src/ComboSelect";

//drawer
const ParaDrawer: FunctionComponent = () => {
    const [open, setOpen] = React.useState<boolean>(false);
    const [visible, setVisible] = React.useState<boolean>(false);
    const [vTitle, setVtitle] = React.useState<boolean>(false);
    const [place, setPlace] = React.useState<any>('right');
    const [R, setR] = React.useState<any>(0);
    const cRef = React.useRef<any>();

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
                >
                    <section style={{
                        width: 300,
                        padding: 24,
                        overflow: 'auto',
                        display: 'inline-block',
                        whiteSpace: 'nowrap'
                    }}
                             onScroll={() => {
                                 console.log(cRef.current)
                                 cRef.current?.closePopup?.()
                             }}>
                        {/*<p>Some contents...</p>*/}
                        {/*<p>Some contents...</p>*/}
                        {/*<p>Some contents...</p>*/}
                        Some contents...
                        Some contents...
                        Some contents...
                        Some contents...
                        Some contents...
                        Some contents...
                        <div style={{width: 200}}>
                            <ComboSelect
                                refresh={R}
                                action={cRef}
                                mode={'tree'}
                                allowClear={true}
                                checkable={true}
                                TreeProps={{
                                    treeData: [
                                        {
                                            title: '0-0',
                                            key: '0-0',
                                            children: [
                                                {
                                                    title: '0-0-0',
                                                    key: '0-0-0',
                                                    children: [
                                                        {title: '0-0-0-0', key: '0-0-0-0'},
                                                        {title: '0-0-0-1', key: '0-0-0-1'},
                                                        {title: '0-0-0-2', key: '0-0-0-2'},
                                                    ],
                                                }
                                            ]
                                        },
                                        {
                                            title: '0-1',
                                            key: '0-1',
                                            children: [
                                                {title: '0-1-0-0', key: '0-1-0-0'},
                                                {title: '0-1-0-1', key: '0-1-0-1'},
                                                {title: '0-1-0-2', key: '0-1-0-2'},
                                            ],
                                        },
                                        {
                                            title: '0-2',
                                            key: '0-2',
                                        }
                                    ],
                                    checkStrictly: true,
                                    onExpand: () => {
                                        console.log('expand')
                                        setR(Math.random())
                                    }
                                }}
                            />
                            {/*<ComboSelect*/}
                            {/*    action={cRef}*/}
                            {/*    mode={'tree'}*/}
                            {/*    ctx={'demo'}*/}
                            {/*    url={'/list/all'}*/}
                            {/*    showSearch={true}*/}
                            {/*    replaceFields={{key: 'key', title: 'name'}}*/}
                            {/*    TreeProps={{*/}
                            {/*        pagination: true,*/}
                            {/*    }}*/}
                            {/*/>*/}
                        </div>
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
