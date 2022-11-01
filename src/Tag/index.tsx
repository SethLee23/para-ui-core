/**
 * @author Hanz
 * @date 2022/1/11 上午10:15
 * @description tag
 */
import React, {FC, PropsWithChildren, useEffect, useState} from 'react';
import CloseIcon from "@para-ui/icons/Close";
import clsx from "clsx";
import TagGroup, {TagGroupProps} from './TagGroup';
import {$prefixCls} from '../GlobalContext/constant';
import AutoTips from "../AutoTips";
import './index.scss';

//预设颜色类型
type PresetColorTypes = 'blue' | 'green' | 'yellow' | 'red';

//tag属性
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** 颜色 */
    color?: string | PresetColorTypes;
    /** 可关闭 */
    closable?: boolean;
    /** 关闭图标 */
    closeIcon?: React.ReactNode;
    /** 是否显示 */
    visible?: boolean;
    /** onclose */
    onClose?: (event: React.MouseEvent) => void;
    /** 图标 */
    icon?: React.ReactNode;
    /** cls */
    className?: string;
    /** 显示边框 */
    bordered?: boolean;
    /** 大小 */
    size?: 'small' | 'large';
}

//with children
export type TagPropsWithChild = PropsWithChildren<TagProps>;

//预设颜色列表
const PresetColors: string[] = ['blue', 'green', 'yellow', 'red'];

//tag
const InternalTag: FC<TagPropsWithChild> = (props: TagPropsWithChild) => {
    const {
        className,
        children,
        icon,
        color,
        onClose,
        closeIcon,
        closable = false,
        bordered = false,
        size = 'small',
        style,
        visible: visibleTag,
        ...restProps
    } = props;

    const [visible, setVisible] = useState<boolean>(true); //显示tag

    useEffect(() => {
        if ('visible' in props) {
            setVisible(!!visibleTag);
        }
    }, [visibleTag]);

    //是否预设颜色
    const isPresetColor = (): boolean => {
        if (!color) return false;
        return PresetColors.includes(color);
    };

    //tag style
    const tagStyle = {
        color: color && !isPresetColor() ? color : undefined,
        ...style
    };

    //tag cls
    const tagClassName = clsx(
        `${$prefixCls}-tag`,
        className,
        {
            [`${$prefixCls}-tag-has-color`]: color,
            [`${$prefixCls}-tag-hidden`]: !visible,
            [`${$prefixCls}-tag-bordered`]: bordered,
            [`${$prefixCls}-tag-large`]: size === 'large',
            [`${$prefixCls}-tag-${color}`]: isPresetColor()
        }
    );

    //tag close click
    const handleCloseClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onClose?.(e);
        if (e.defaultPrevented) {
            return;
        }
        if (!('visible' in props)) {
            setVisible(false);
        }
    };

    //渲染close icon
    const renderCloseIcon = () => {
        if (!closable) return null;
        return closeIcon ? (
            <span className={'tag-close-icon'} onClick={handleCloseClick}>
                {closeIcon}
            </span>
        ) : <CloseIcon className={'tag-close-icon'} onClick={handleCloseClick}/>;
    };

    return (
        <span {...restProps} className={tagClassName} style={tagStyle}>
                {
                    icon ? (
                        <>
                            {icon}
                            {children && <AutoTips><span>{children}</span></AutoTips>}
                        </>
                    ) : children ? <AutoTips>{children}</AutoTips> : null
                }
            {renderCloseIcon()}
        </span>
    );
};


type mergedTagType = typeof InternalTag & {};

export type {TagGroupProps};
export {TagGroup};

export const Tag = InternalTag as mergedTagType;
export default Tag;
