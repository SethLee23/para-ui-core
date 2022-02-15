import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tooltip from 'src/Tooltip';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicTooltip, tooltipPlacement, tooltipArrow, tooltipInteractive} from './codeString';
import apiData from './api';
import Delete from '@para-ui/icons/Delete';
import './index.scss';

//toolTip
const ParaTooltip: FunctionComponent = () => {

    return (
        <div className={'paraui-toolTip-demo'}>
            <Title name={'文字提示'}>代码演示</Title>
            <CodeBox code={basicTooltip} title={'基本'} description={'最简单的用法。'}>
                <Tooltip title="Delete">
                    <span>
                        <Delete/>
                    </span>
                </Tooltip>
            </CodeBox>
            <CodeBox code={tooltipPlacement} title={'工具提示的定位'} description={'工具提示组件提供了 12 个位置的选项。'}>
                <Tooltip title="top-start" placement="top-start">
                    <span>top-start</span>
                </Tooltip>
            </CodeBox>
            <CodeBox code={tooltipArrow} title={'带有箭头'} description={'带箭头的工具提示。'}>
                <Tooltip title="Add" arrow>
                    <span>Arrow</span>
                </Tooltip>
            </CodeBox>
            <CodeBox code={tooltipInteractive} title={'交互式'} description={'工具提示可以是可交互的。'}>
                <Tooltip title="Add" interactive>
                    <span>Interactive</span>
                </Tooltip>
            </CodeBox>
            <APITable data={apiData} link={'https://v4.mui.com/zh/api/tooltip/#tooltip-api'}/>
        </div>
    );
};

export default ParaTooltip;
