/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicTooltip = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title={'文字提示'}>
    <span>Tooltip</span>
</Tooltip>
`;

export const tooltipPlacement = `
import Tooltip from '@para-ui/core/Tooltip';
import Button from '@para-ui/core/Button';

const text = <span>文字提示</span>;
const buttonWidth = 70;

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
`;

export const tooltipArrow = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title={'文字提示'} arrow={false}>
    <span>no arrow</span>
</Tooltip>
`;

export const tooltipInteractive = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title="文字提示" interactive>
    <span>Interactive</span>
</Tooltip>
`;


