/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicPopover = `
import Popover from '@para-ui/core/Popover';
import Button from '@para-ui/core/Button';

const [anchorEl, setAnchorEl] = React.useState(null);

const handleClick = (e: React.MouseEvent<any>) => {
    setAnchorEl(e.currentTarget);
};

const handleClose = () => {
    setAnchorEl(null);
};

<Button onClick={handleClick}>
    Open Popover
</Button>
<Popover
    open={open}
    anchorEl={anchorEl}
    onClose={handleClose}
    anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'center'
    }}
    transformOrigin={{
        vertical: 'top',
        horizontal: 'center'
    }}
>
    <p style={{padding: '15px'}}>The content of the Popover.</p>
</Popover>
`;


