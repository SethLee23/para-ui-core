/**
 * @author Hanz
 * @date 2022/4/2 上午10:45
 * @description
 */
import React, { FC } from 'react';
import clsx from 'clsx';
import { LargeSearch, SmallSearch } from './images';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls } from '../GlobalContext/constant';
import useGlobalProps from '../Hooks/useGlobalProps';
import './index.scss';

export interface QueryingProps {
    /** cls */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 尺寸 */
    size?: 'large' | 'small';
    /** 图片样式 */
    imageStyle?: React.CSSProperties;
    /** 图片 */
    image?: React.ReactNode;
    /** 描述 */
    description?: React.ReactNode;
    /** 自定义节点 */
    customQuerying?: React.ReactNode;

    [name: string]: any;
}

const imageMap: Record<string, any> = {
    large: <LargeSearch />,
    small: <SmallSearch />
};

//Querying 查询中
const Querying: FC<QueryingProps> = props => {
    const {
        className,
        style,
        size = 'large',
        imageStyle,
        image = imageMap[size],
        description,
        customQuerying
    } = useGlobalProps<QueryingProps>(props, 'Querying');

    const intl = useFormatMessage('Querying', localeJson);

    const des = typeof description !== 'undefined' ? description : intl({ id: 'querying' });
    const alt = typeof des === 'string' ? des : 'querying';
    let imageNode: React.ReactNode = null;

    if (typeof image === 'string') {
        imageNode = (
            <img
                src={image}
                alt={alt}
            />
        );
    } else {
        imageNode = image;
    }

    return (
        <div
            className={clsx(`${$prefixCls}-querying`, className, `${$prefixCls}-querying-${size}`)}
            style={style}
        >
            {customQuerying ? (
                customQuerying
            ) : (
                <>
                    <div
                        className={`querying-image ${!props?.image ? `querying-image-${size}` : ''}`}
                        style={imageStyle}
                    >
                        {imageNode}
                    </div>
                    {des && <div className={'querying-description'}>{des}</div>}
                </>
            )}
        </div>
    );
};

export default Querying;
