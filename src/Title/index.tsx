/**
 * @author Hanz
 * @date 2022/8/11 2:54 PM
 * @description 标题
 */
import React, {FC, ReactNode} from 'react';
import clsx from 'clsx';
import './index.scss';

//标题属性
interface TitleProps {
    /** 标题 **/
    title: ReactNode;
    /** 子标题 **/
    subTitle?: ReactNode;
    /** 图标 **/
    icon?: ReactNode;
    /** 链接 **/
    link?: {
        href: string;
        target?: string;
        onClick?: React.MouseEventHandler<HTMLElement>;
        children?: ReactNode;
    };
    /** 尺寸，仅在 icon 存在时有效 **/
    size?: 'small' | 'medium' | 'large';
    /** cls */
    className?: string;
}

//标题
export const Title: FC<TitleProps> = (props) => {
    const {title, subTitle, icon, link, size = 'medium', className} = props;

    //cls
    const makeCls = clsx(
        'paraui-title',
        className,
        icon && `paraui-title-${size}`
    );

    return (
        <div className={makeCls}>
            {icon ? <span className="paraui-title-icon">{icon}</span> : <span className="paraui-title-ink"/>}
            <span className="paraui-title-text">{title}</span>
            {subTitle && <span className="paraui-title-subtext">{subTitle}</span>}
            {link && <a className="paraui-title-link" target="_blank" {...link}/>}
        </div>
    );
};

export default Title;
