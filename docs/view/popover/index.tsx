import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Popover from 'src/Popover';
import Popover1 from '@material-ui/core/Popover';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicPopover} from './codeString';
import apiData from './api';
import './index.scss';
import Tooltip from "src/TooltipRc";

//popover
const ParaPopover: FunctionComponent = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);

    const handleClick = (e: React.MouseEvent<any>) => {
        setAnchorEl(e.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);

    return (
        <div className={'paraui-popover-demo'}>
            <Title name={'弹出框'}>代码演示</Title>
            <CodeBox code={basicPopover} title={'基本'} description={'简单的弹出框。'}>
                <Popover content={'The content of the Popover.'}>
                    <Button variant={'outlined'}>Open Popover</Button>
                </Popover>
                {/*<Button onClick={handleClick}>*/}
                {/*    Open Popover*/}
                {/*</Button>*/}
                {/*<Popover*/}
                {/*    open={open}*/}
                {/*    anchorEl={anchorEl}*/}
                {/*    onClose={handleClose}*/}
                {/*>*/}
                {/*    <p style={{padding: '15px'}}>The content of the Popover.</p>*/}
                {/*</Popover>*/}
            </CodeBox>
            <APITable data={apiData} link={'https://v4.mui.com/zh/api/popover'}/>
        </div>
    );
};

export default ParaPopover;
