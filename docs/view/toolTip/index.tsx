import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tooltip from 'src/TooltipRc';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicTooltip, tooltipPlacement, tooltipArrow, tooltipInteractive} from './codeString';
import apiData from './api';
import './index.scss';

//toolTip
const ParaTooltip: FunctionComponent = () => {
    const text = <span>文字提示</span>;
    const buttonWidth = 70;

    return (
        <div className={'paraui-toolTip-demo'}>
            <Title name={'文字提示'}>代码演示</Title>
            <CodeBox code={basicTooltip} title={'基本'} description={'最简单的用法。'}>
                <Tooltip title={'文字提示'}>
                    <span>Tooltip</span>
                </Tooltip>
            </CodeBox>
            <CodeBox code={tooltipPlacement} title={'工具提示的定位'} description={'工具提示组件提供了 12 个位置的选项。'}>
                <div className="demo">
                    <div style={{marginLeft: buttonWidth, whiteSpace: 'nowrap'}}>
                        <Tooltip placement="topLeft" title={text}>
                            <Button variant='outlined'>TL</Button>
                        </Tooltip>
                        <Tooltip placement="top" title={text}>
                            <Button variant='outlined'>Top</Button>
                        </Tooltip>
                        <Tooltip placement="topRight" title={text}>
                            <Button variant='outlined'>TR</Button>
                        </Tooltip>
                    </div>
                    <div style={{width: buttonWidth, float: 'left'}}>
                        <Tooltip placement="leftTop" title={text}>
                            <Button variant='outlined'>LT</Button>
                        </Tooltip>
                        <Tooltip placement="left" title={text}>
                            <Button variant='outlined'>Left</Button>
                        </Tooltip>
                        <Tooltip placement="leftBottom" title={text}>
                            <Button variant='outlined'>LB</Button>
                        </Tooltip>
                    </div>
                    <div style={{width: buttonWidth, marginLeft: buttonWidth * 4 + 24}}>
                        <Tooltip placement="rightTop" title={text}>
                            <Button variant='outlined'>RT</Button>
                        </Tooltip>
                        <Tooltip placement="right" title={text}>
                            <Button variant='outlined'>Right</Button>
                        </Tooltip>
                        <Tooltip placement="rightBottom" title={text}>
                            <Button variant='outlined'>RB</Button>
                        </Tooltip>
                    </div>
                    <div style={{marginLeft: buttonWidth, clear: 'both', whiteSpace: 'nowrap'}}>
                        <Tooltip placement="bottomLeft" title={text}>
                            <Button variant='outlined'>BL</Button>
                        </Tooltip>
                        <Tooltip placement="bottom" title={text}>
                            <Button variant='outlined'>Bottom</Button>
                        </Tooltip>
                        <Tooltip placement="bottomRight" title={text}>
                            <Button variant='outlined'>BR</Button>
                        </Tooltip>
                    </div>
                </div>
            </CodeBox>
            <CodeBox code={tooltipArrow} title={'无箭头'} description={'无箭头的工具提示。'}>
                <Tooltip title={'文字提示'} arrow={false}>
                    <span>no arrow</span>
                </Tooltip>
            </CodeBox>
            <CodeBox code={tooltipInteractive} title={'交互式'} description={'工具提示可以是可交互的。'}>
                <Tooltip title={'文字提示'}>
                    <span>Interactive</span>
                </Tooltip>
            </CodeBox>
            <APITable data={apiData} link={'https://v4.mui.com/zh/api/tooltip/#tooltip-api'}/>
        </div>
    );
};

export default ParaTooltip;
