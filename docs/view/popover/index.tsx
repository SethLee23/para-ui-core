import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Popover from 'src/Popover';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicPopover,
    triggerPopover,
    placementPopover,
    controlPopover
} from './codeString';
import apiData from './api';
import './index.scss';

//popover
const ParaPopover: FunctionComponent = () => {
    const content = (
        <div style={{width: '200px', padding: '16px 24px'}}>
            <p>Content</p>
            <p>Content</p>
        </div>
    );
    const buttonWidth = 70;
    const [visible, setVisible] = React.useState(false);
    const hide = () => {
        setVisible(false);
    };
    const handleVisibleChange = (vis: boolean) => {
        setVisible(vis);
    };

    return (
        <div className={'paraui-popover-demo'}>
            <Title name={'弹出框'}>代码演示</Title>
            <CodeBox components={{Button,Popover}} code={basicPopover} title={'基本'} description={'简单的用法。'}>
                <Popover content={content} trigger={'hover'}>
                    <Button variant={'outlined'}>Hover me</Button>
                </Popover>
            </CodeBox>
            <CodeBox components={{Button,Popover}} code={triggerPopover} title={'三种触发方式'} description={'鼠标移入、聚集、点击。'}>
                <div className="popover-trigger">
                    <Popover content={content} title="Title" trigger="hover">
                        <Button variant={'outlined'}>Hover me</Button>
                    </Popover>
                    <Popover content={content} title="Title" trigger="focus">
                        <Button variant={'outlined'}>Focus me</Button>
                    </Popover>
                    <Popover content={content} title="Title" trigger="click">
                        <Button variant={'outlined'}>Click me</Button>
                    </Popover>
                </div>
            </CodeBox>
            <CodeBox components={{Button,Popover}} code={placementPopover} title={'位置'} description={'位置有12个方向。'}>
                <div className="popover-placement">
                    <div style={{marginLeft: buttonWidth, whiteSpace: 'nowrap'}}>
                        <Popover placement="topLeft" content={content}>
                            <Button variant='outlined'>TL</Button>
                        </Popover>
                        <Popover placement="top" content={content}>
                            <Button variant='outlined'>Top</Button>
                        </Popover>
                        <Popover placement="topRight" content={content}>
                            <Button variant='outlined'>TR</Button>
                        </Popover>
                    </div>
                    <div style={{width: buttonWidth, float: 'left'}}>
                        <Popover placement="leftTop" content={content}>
                            <Button variant='outlined'>LT</Button>
                        </Popover>
                        <Popover placement="left" content={content}>
                            <Button variant='outlined'>Left</Button>
                        </Popover>
                        <Popover placement="leftBottom" content={content}>
                            <Button variant='outlined'>LB</Button>
                        </Popover>
                    </div>
                    <div style={{width: buttonWidth, marginLeft: buttonWidth * 4 + 24}}>
                        <Popover placement="rightTop" content={content}>
                            <Button variant='outlined'>RT</Button>
                        </Popover>
                        <Popover placement="right" content={content}>
                            <Button variant='outlined'>Right</Button>
                        </Popover>
                        <Popover placement="rightBottom" content={content}>
                            <Button variant='outlined'>RB</Button>
                        </Popover>
                    </div>
                    <div style={{marginLeft: buttonWidth, clear: 'both', whiteSpace: 'nowrap'}}>
                        <Popover placement="bottomLeft" content={content}>
                            <Button variant='outlined'>BL</Button>
                        </Popover>
                        <Popover placement="bottom" content={content}>
                            <Button variant='outlined'>Bottom</Button>
                        </Popover>
                        <Popover placement="bottomRight" content={content}>
                            <Button variant='outlined'>BR</Button>
                        </Popover>
                    </div>
                </div>
            </CodeBox>
            <CodeBox components={{Button,Popover}} code={controlPopover} title={'从浮层内关闭'} description={'使用 visible 属性控制浮层显示。'}>
                <Popover
                    content={
                        <div style={{width: '200px', padding: '15px'}}>
                            <a onClick={hide} style={{color: '#3666d6', cursor: 'pointer'}}>Close</a>
                        </div>
                    }
                    trigger="click"
                    visible={visible}
                    onVisibleChange={handleVisibleChange}
                >
                    <Button variant="outlined">Click me</Button>
                </Popover>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaPopover;
