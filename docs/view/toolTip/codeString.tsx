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
    <span>top-start</span>
</Tooltip>
`;

export const tooltipArrow = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title="Add" arrow>
    <span>Arrow</span>
</Tooltip>
`;

export const tooltipInteractive = `
import Tooltip from '@para-ui/core/Tooltip';

<Tooltip title="Add" interactive>
    <span>Interactive</span>
</Tooltip>
`;


