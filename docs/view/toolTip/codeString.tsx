/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicTooltip = `
import Tooltip from '@para-ui/core/Tooltip';
import Button from '@para-ui/core/Button';
import Delete from '@para-ui/icons/Delete';

<Tooltip title="Delete">
    <span>
        <Delete/>
    </span>
</Tooltip>
`;

export const tooltipPlacement = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title="top-start" placement="top-start">
    <span>
        <Button>top-start</Button>
    </span>
</Tooltip>
`;

export const tooltipArrow = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title="Add" arrow>
    <span>
        <Button>Arrow</Button>
    </span>
</Tooltip>
`;

export const tooltipInteractive = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title="Add" interactive>
    <span>
        <Button>Interactive</Button>
    </span>
</Tooltip>
`;


