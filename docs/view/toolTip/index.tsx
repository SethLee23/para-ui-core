import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import Tooltip from 'src/Tooltip';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import { basicTooltip, tooltipPlacement, tooltipFollowCursor, disableTooltip } from './codeString';
import apiData from './api';
import Badge from '../../components/badge';
import Faq from '../../components/faq';
import './index.scss';

//toolTip
const ParaTooltip: FunctionComponent = () => {
    const text = <span>文字提示</span>;
    const buttonWidth = 70;

    return (
        <div className={'paraui-toolTip-demo'}>
            <Title
                name={'文字提示'}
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
                components={{ Badge, Faq, Tooltip, Button }}
                code={basicTooltip}
                title={'基本'}
                description={'最简单的用法。'}
            >
                <Tooltip title="文字提示">
                    <span>鼠标移入显示</span>
                </Tooltip>
            </CodeBox>
            <CodeBox
                components={{ Badge, Faq, Tooltip, Button }}
                code={disableTooltip}
                title={'禁用原因提示'}
                description={'禁用状态下，需要告知禁用原因时。'}
            >
                <Tooltip
                    title="禁用原因提示"
                    disabled
                >
                    <span>禁用原因提示</span>
                </Tooltip>
            </CodeBox>

            <CodeBox
                components={{ Badge, Faq, Tooltip, Button }}
                code={tooltipPlacement}
                title={'位置'}
                description={'位置有12个方向。'}
            >
                <div className="demo">
                    <div style={{ marginLeft: buttonWidth, whiteSpace: 'nowrap' }}>
                        <Tooltip
                            placement="topLeft"
                            title={text}
                        >
                            <Button variant="outlined">TL</Button>
                        </Tooltip>
                        <Tooltip
                            placement="top"
                            title={text}
                        >
                            <Button variant="outlined">Top</Button>
                        </Tooltip>
                        <Tooltip
                            placement="topRight"
                            title={text}
                        >
                            <Button variant="outlined">TR</Button>
                        </Tooltip>
                    </div>
                    <div style={{ width: buttonWidth, float: 'left' }}>
                        <Tooltip
                            placement="leftTop"
                            title={text}
                        >
                            <Button variant="outlined">LT</Button>
                        </Tooltip>
                        <Tooltip
                            placement="left"
                            title={text}
                        >
                            <Button variant="outlined">Left</Button>
                        </Tooltip>
                        <Tooltip
                            placement="leftBottom"
                            title={text}
                        >
                            <Button variant="outlined">LB</Button>
                        </Tooltip>
                    </div>
                    <div style={{ width: buttonWidth, marginLeft: buttonWidth * 4 + 24 }}>
                        <Tooltip
                            placement="rightTop"
                            title={text}
                        >
                            <Button variant="outlined">RT</Button>
                        </Tooltip>
                        <Tooltip
                            placement="right"
                            title={text}
                        >
                            <Button variant="outlined">Right</Button>
                        </Tooltip>
                        <Tooltip
                            placement="rightBottom"
                            title={text}
                        >
                            <Button variant="outlined">RB</Button>
                        </Tooltip>
                    </div>
                    <div style={{ marginLeft: buttonWidth, clear: 'both', whiteSpace: 'nowrap' }}>
                        <Tooltip
                            placement="bottomLeft"
                            title={text}
                        >
                            <Button variant="outlined">BL</Button>
                        </Tooltip>
                        <Tooltip
                            placement="bottom"
                            title={text}
                        >
                            <Button variant="outlined">Bottom</Button>
                        </Tooltip>
                        <Tooltip
                            placement="bottomRight"
                            title={text}
                        >
                            <Button variant="outlined">BR</Button>
                        </Tooltip>
                    </div>
                </div>
            </CodeBox>
            <CodeBox
                components={{ Badge, Faq, Tooltip, Button }}
                code={tooltipFollowCursor}
                title={'跟随光标'}
                description={'跟随光标移动。'}
            >
                <Tooltip
                    title="文字提示"
                    followCursor={true}
                >
                    <div style={{ width: '200px', height: '100px', backgroundColor: 'rgb(248, 249, 251)' }}></div>
                </Tooltip>
            </CodeBox>
            <APITable data={apiData} />
            <Faq
                list={[
                    {
                        question: '为何有时候 HOC 组件无法生效？',
                        answer: (
                            <>
                                <p>
                                    请确保 <code>Tooltip</code> 的子元素能接受 <code>onMouseEnter</code>、
                                    <code>onMouseLeave</code>、<code>onPointerEnter</code>、<code>onPointerLeave</code>
                                    、<code>onFocus</code>、<code>onClick</code> 事件。
                                </p>
                                <p>
                                    解决方案： 请参考{' '}
                                    <a href="https://github.com/react-component/tooltip/issues/224">这个 issue</a> 和{' '}
                                    <a href={'https://github.com/react-component/tooltip/issues/51'}>这个issue</a>
                                </p>
                            </>
                        )
                    },
                    {
                        question: '为何设置arrow无法生效？',
                        answer: 'ParaUI 4.x版本不再支持arrow'
                    },
                    {
                        question: '为何设置autoAdjustOverflow无法生效？',
                        answer: '将Tooltip组件包裹在overflow: hidden的元素中会导致autoAdjustOverflow失效'
                    }
                ]}
            />
        </div>
    );
};

export default ParaTooltip;
