import React, {FC} from 'react';

import './index.scss';

interface TitleProps {
    /**
     * 标题名
     */
    name: string;
}

//code box
const Title: FC<TitleProps & {badge?: React.ReactNode}> = (props) => {
    const {name, children} = props;

    return (
        <div className={'module-title'}>
            <div className={'module-title-name'}>{name}</div>
            {props.badge}
            <div className={'module-title-sub'}>{children}</div>
        </div>
    );
};

export default Title;
