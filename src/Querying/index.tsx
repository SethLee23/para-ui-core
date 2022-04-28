/**
 * @author Hanz
 * @date 2022/4/2 上午10:45
 * @description
 */
import React, {FC} from "react";
import clsx from "clsx";
import {LargeSearch, SmallSearch} from './images';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import './index.scss';

export interface QueryingProps {
    className?: string;
    style?: React.CSSProperties;
    size?: 'large' | 'small';
    imageStyle?: React.CSSProperties;
    image?: React.ReactNode;
    description?: React.ReactNode;
    customEmpty?: React.ReactNode;
}

const imageMap: Record<string, any> = {
    'large': <LargeSearch/>,
    'small': <SmallSearch/>
};

//Querying 查询中
const Querying: FC<QueryingProps> = (props) => {
    const {
        className,
        style,
        size = 'large',
        imageStyle,
        image = imageMap[size],
        description,
        customEmpty
    } = props;

    const intl = useFormatMessage('Querying', localeJson);

    const des = typeof description !== 'undefined' ? description : intl({id: 'querying'});
    const alt = typeof des === 'string' ? des : 'querying';
    let imageNode: React.ReactNode = null;

    if (typeof image === 'string') {
        imageNode = <img src={image} alt={alt}/>;
    } else {
        imageNode = image;
    }

    return (
        <div className={clsx('paraui-querying', className, `paraui-querying-${size}`)} style={style}>
            {
                customEmpty ? customEmpty : <>
                    <div className={'paraui-querying-image'} style={imageStyle}>
                        {imageNode}
                    </div>
                    {des && <div className={'paraui-querying-description'}>
                        {des}
                    </div>}
                </>
            }
        </div>
    );
};

export default Querying;
