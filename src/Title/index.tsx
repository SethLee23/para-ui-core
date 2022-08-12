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
    title: ReactNode;
    subTitle?: ReactNode;
    icon?: ReactNode;
    link?: {
        href: string;
        target?: string;
        onClick?: React.MouseEventHandler<HTMLElement>;
        children?: ReactNode;
    };
    size?: 'small' | 'medium' | 'large';
    className?: string;
}

//标题
export const Title: FC<TitleProps> = (props) => {
    const {title, subTitle, icon, link, size = 'medium', className} = props;

    const makeCls = clsx(
        'paraui-title',
        className,
        {[`paraui-title-${size}`]: icon}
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
