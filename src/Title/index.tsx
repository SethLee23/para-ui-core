/**
 * @author Hanz
 * @date 2022/8/11 2:54 PM
 * @description 标题
 */
import React, {FC, ReactNode} from 'react';
import clsx from 'clsx';
import {$prefixCls} from "../GlobalContext/constant";
import './index.scss';

//标题属性
interface TitleProps {
    /** 标题 **/
    title: ReactNode;
    /** 副标题 **/
    subTitle?: ReactNode;
    /** 图标 **/
    icon?: ReactNode;
    /** 链接 **/
    link?: {
        href: string;
        text: ReactNode;
        target?: string;
        onClick?: React.MouseEventHandler<HTMLElement>;
    };
    /** 尺寸，仅在 icon 存在时有效 **/
    size?: 'small' | 'medium' | 'large';
    /** cls */
    className?: string;
    /** style */
    style?: React.CSSProperties;
}

//标题
export const Title: FC<TitleProps> = (props) => {
    const {title, subTitle, icon, link, size = 'medium', className, style} = props;

    //cls
    const makeCls = clsx(
        `${$prefixCls}-title`,
        className,
        icon && `${$prefixCls}-title-${size}`
    );

    return (
        <div className={makeCls} style={style}>
            {icon ? <span className={`${$prefixCls}-title-icon`}>{icon}</span> :
                <span className={`${$prefixCls}-title-ink`}/>}
            <span className={`${$prefixCls}-title-text`}>{title}</span>
            {subTitle && <span className={`${$prefixCls}-title-subtext`}>{subTitle}</span>}
            {link && <a className={`${$prefixCls}-title-link`} target={link.target || '_blank'} href={link.href}
                        onClick={link.onClick}>{link.text}</a>}
        </div>
    );
};

export default Title;
