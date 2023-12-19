import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import Drawer from 'src/Drawer';
import Button from 'src/Button';
import RadioGroup from 'src/RadioGroup';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import Badge from '../../components/badge';
import {
    basicDrawer,
    drawerSize,
    drawerPlace,
    drawerWithTitle,
    drawerOnlyClose,
    drawerWithResize,
    drawerMultiLevel,
    drawerRenderDom
} from './codeString';
import apiData from './api';
import type { IPlacement } from 'src/Drawer/interface';
import './index.scss';

//drawer
const ParaDrawer: FunctionComponent = () => {
    const [open, setOpen] = React.useState<boolean>(false);
    const [visible, setVisible] = React.useState<boolean>(false);
    const [vTitle, setVtitle] = React.useState<boolean>(false);
    const [resizeShow, setResizeShow] = React.useState<boolean>(false);
    const [place, setPlace] = React.useState<IPlacement>('right');
    const [vDom, setVdom] = React.useState<boolean>(false);
    const [firstLevel, setFirstLevel] = React.useState(false);
    const [secondLevel, setSecondLevel] = React.useState(false);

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

    const onRadioChange = (val: IPlacement) => {
        setPlace(val);
    };
    const showFirstDrawer = () => {
        setFirstLevel(true);
    };

    const onFirstClose = () => {
        setFirstLevel(false);
    };

    const showSecondDrawer = () => {
        setSecondLevel(true);
    };

    const onSecondClose = () => {
        setSecondLevel(false);
    };

    return (
        <div className={'paraui-drawer-demo'}>
            <Title
                name={'抽屉'}
                badge={
                    <Badge
                        content={'rc-drawer'}
                        link={'https://www.npmjs.com/package/rc-drawer'}
                    />
                }
            >
                代码演示
            </Title>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={basicDrawer}
                title={'基础抽屉'}
                description={'基础抽屉，点击触发按钮抽屉从右滑出，点击遮罩区关闭。'}
            >
                <Button onClick={showDrawer}>Open</Button>
                <Drawer
                    onClose={onClose}
                    open={open}
                >
                    <section style={{ padding: 24 }}>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </section>
                </Drawer>
            </CodeBox>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={drawerSize}
                title={'不同尺寸'}
                description={'预设抽屉宽度, large：1000px、 medium：630px、 small：400px。'}
            >
                <></>
            </CodeBox>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={drawerWithTitle}
                title={'标题和额外操作'}
                description={'带有标题和额外操作的抽屉。title 属性自定义标题，extra 属性可自定义右侧操作栏。'}
            >
                <Button onClick={showDrawerWithTitle}>Open</Button>
                <Drawer
                    onClose={onCloseWithTitle}
                    open={vTitle}
                    title={
                        '标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏'
                    }
                    onOk={onCloseWithTitle}
                    onCancel={onCloseWithTitle}
                    destroyOnClose={true}
                    // extra={<>操作栏</>}
                >
                    <section style={{ padding: 24 }}>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </section>
                </Drawer>
            </CodeBox>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={drawerOnlyClose}
                title={'只有关闭按钮'}
                description={'右侧操作栏只有关闭按钮，不需要确认按钮。'}
            >
                <></>
            </CodeBox>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={drawerWithResize}
                title={'拖拽边线调整抽屉尺寸'}
                description={
                    '鼠标悬浮在抽屉边线时可通过拖拽调整抽屉尺寸，不保存拖拽效果。请注意拖拽只可以增大抽屉尺寸，不可以减小！因为减小尺寸会失去设计时给出尺寸的意义。'
                }
            >
                <Button onClick={() => setResizeShow(true)}>Open</Button>
                <Drawer
                    onClose={() => setResizeShow(false)}
                    open={resizeShow}
                    title={
                        '标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏标题超出隐藏'
                    }
                    onOk={() => setResizeShow(false)}
                    onCancel={() => setResizeShow(false)}
                    resizable
                >
                    <section style={{ padding: 24 }}>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </section>
                </Drawer>
            </CodeBox>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={drawerRenderDom}
                title={'渲染在当前 DOM'}
                description={'渲染在当前 dom 里。自定义容器，查看 getContainer。'}
            >
                <section className="drawer-render-current-wrapper">
                    <Button onClick={() => setVdom(true)}>Open</Button>
                    <Drawer
                        open={vDom}
                        onClose={() => setVdom(false)}
                        getContainer={false}
                        style={{ position: 'absolute' }}
                        destroyOnClose={true}
                        width={300}
                        onOk={onCloseWithTitle}
                        onCancel={onCloseWithTitle}
                    >
                        <section style={{ padding: 24 }}>
                            <p>Some contents...</p>
                            <p>Some contents...</p>
                            <p>Some contents...</p>
                        </section>
                    </Drawer>
                </section>
            </CodeBox>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={drawerMultiLevel}
                title={'多层抽屉'}
                description={'在抽屉内打开新的抽屉'}
            >
                <>
                    <Button onClick={showFirstDrawer}>Open first drawer</Button>
                    <Drawer
                        title="First-level drawer"
                        showExtra={false}
                        width={620}
                        onClose={onFirstClose}
                        open={firstLevel}
                    >
                        <Button onClick={showSecondDrawer}>Open second drawer</Button>
                        <Drawer
                            title="Second-level drawer"
                            width={420}
                            onClose={onSecondClose}
                            open={secondLevel}
                            showExtra={false}
                        >
                            This is two-level drawer
                        </Drawer>
                    </Drawer>
                </>
            </CodeBox>
            <CodeBox
                components={{ Button, Drawer, RadioGroup, Badge }}
                code={drawerPlace}
                title={'自定义位置'}
                description={'自定义位置，点击触发按钮抽屉从相应的位置滑出，点击遮罩区关闭。'}
            >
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
                <br />
                <Button onClick={showDrawerWithPlace}>Open</Button>
                <Drawer
                    placement={place}
                    onClose={onCloseWithPlace}
                    open={visible}
                    resizable
                >
                    <section style={{ padding: 24 }}>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                        <p>Some contents...</p>
                    </section>
                </Drawer>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaDrawer;
