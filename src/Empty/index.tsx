/**
 * @author Hanz
 * @date 2022/4/2 上午10:45
 * @description
 */
import React, {FC} from "react";
import clsx from "clsx";
import {LargeNull, SmallNull} from './images';
import './index.scss';

export interface EmptyProps {
    className?: string;
    style?: React.CSSProperties;
    size?: 'large' | 'small';
    imageStyle?: React.CSSProperties;
    image?: React.ReactNode;
    description?: React.ReactNode;
    showRefresh?: boolean;
    onRefresh?: (event: React.MouseEvent) => void;
}

const imageMap: Record<string, any> = {
    'large': <LargeNull/>,
    'small': <SmallNull/>
};

//empty空状态
const Empty: FC<EmptyProps> = (props) => {
    const {
        className,
        style,
        size = 'large',
        imageStyle,
        image = imageMap[size],
        description,
        showRefresh = false,
        onRefresh
    } = props;

    const handleClick = (e: React.MouseEvent) => {
        onRefresh?.(e);
    };

    const des = typeof description !== 'undefined' ? description : '暂无内容';
    const alt = typeof des === 'string' ? des : 'empty';
    let imageNode: React.ReactNode = null;
    let refreshNode: React.ReactNode = showRefresh ?
        <span className={'paraui-empty-description-refresh'}>，点击<span onClick={handleClick}>刷新</span></span> : null;

    if (typeof image === 'string') {
        imageNode = <img src={image} alt={alt}/>;
    } else {
        imageNode = image;
    }

    return (
        <div className={clsx('paraui-empty', className, `paraui-empty-${size}`)}
             style={style}>
            <div className={'paraui-empty-image'} style={imageStyle}>
                {imageNode}
            </div>
            {des && <div className={'paraui-empty-description'}>
                {des}
                {refreshNode}
            </div>}
        </div>
    );
};

export default Empty;
