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
    1: <One size="medium" />,
    2: <Two size="medium" />,
    3: <Three size="medium" />,
    4: <Four size="medium" />,
    5: <Five size="medium" />,
    6: <Six size="medium" />,
    7: <Seven size="medium" />,
    8: <Eight size="medium" />,
    9: <Nine size="medium" />,
    done: <Check size="medium" />
};
export default Icons;
