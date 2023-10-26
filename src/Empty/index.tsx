/**
 * @author Hanz
 * @date 2022/4/2 上午10:45
 * @description
 */
import React, { FC } from 'react';
import clsx from 'clsx';
import { LargeNull, SmallNull } from './images';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import useGlobalProps from '../Hooks/useGlobalProps';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

export interface EmptyProps {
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
    /** 显示刷新按钮 */
    showRefresh?: boolean;
    /** 刷新回调 */
    onRefresh?: (event: React.MouseEvent) => void;
    /** 自定义空节点 */
    customEmpty?: React.ReactNode;

    [name: string]: any;
}

const imageMap: Record<string, any> = {
    large: <LargeNull />,
    small: <SmallNull />
};

//empty空状态
const Empty: FC<EmptyProps> = (props: EmptyProps) => {
    const {
        className,
        style,
        size = 'large',
        imageStyle,
        image = imageMap[size],
        description,
        showRefresh = false,
        onRefresh,
        customEmpty
    } = useGlobalProps<EmptyProps>(props, 'Empty');

    const intl = useFormatMessage('Empty', localeJson);

    const handleClick = (e: React.MouseEvent) => {
        onRefresh?.(e);
    };

    const des = typeof description !== 'undefined' ? description : intl({ id: 'noData' });
    const alt = typeof des === 'string' ? des : 'empty';
    let imageNode: React.ReactNode = null;
    const refreshNode: React.ReactNode = showRefresh ? (
        <span className={'empty-description-refresh'}>
            {intl({ id: 'click' })}
            <span onClick={handleClick}>{intl({ id: 'refresh' })}</span>
        </span>
    ) : null;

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
            className={clsx(`${$prefixCls}-empty`, className, `${$prefixCls}-empty-${size}`)}
            style={style}
        >
            {customEmpty ? (
                customEmpty
            ) : (
                <>
                    <div
                        className={`empty-image ${!props?.image ? `empty-image-${size}` : ''}`}
                        style={imageStyle}
                    >
                        {imageNode}
                    </div>
                    {des && (
                        <div className={'empty-description'}>
                            <>{des}</>
                            {refreshNode}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Empty;
