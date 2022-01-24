import React from 'react';
import One from '@para-ui/icons/One';
import Two from '@para-ui/icons/Two';
import Three from '@para-ui/icons/Three';
import Four from '@para-ui/icons/Four';
import Five from '@para-ui/icons/Five';
import Six from '@para-ui/icons/Six';
import Seven from '@para-ui/icons/Seven';
import Eight from '@para-ui/icons/Eight';
import Nine from '@para-ui/icons/Nine';
import Check from '@para-ui/icons/Check';

//默认图标
const Icons: { [index: string]: React.ReactElement } = {
    1: <One/>,
    2: <Two/>,
    3: <Three/>,
    4: <Four/>,
    5: <Five/>,
    6: <Six/>,
    7: <Seven/>,
    8: <Eight/>,
    9: <Nine/>,
    'done': <Check/>
}
export default Icons;
