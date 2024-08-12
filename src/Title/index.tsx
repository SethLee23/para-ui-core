/**
 * @author Hanz
 * @date 2022/8/11 2:54 PM
 * @description 标题
 */
import React, { FC, ReactNode, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import AutoTips from '../AutoTips';
import { $prefixCls } from '../GlobalContext/constant';
import Help from '../Help';
import Collapse from '../Collapse';
import './index.scss';

const { Panel } = Collapse;

//标题属性
export interface TitleProps {
    /** 标题 **/
    title: ReactNode;
    /**
     * 标题帮住提示
     */
    titleTooltip?: ReactNode;
    /** 帮组提示方向 */
    placement?:
        | 'bottom-end'
        | 'bottom-start'
        | 'bottom'
        | 'left-end'
        | 'left-start'
        | 'left'
        | 'right-end'
        | 'right-start'
        | 'right'
        | 'top-end'
        | 'top-start'
        | 'top';
    /** 提示箭头 */
    arrow?: boolean;
    /** 提示信息icon */
    titoleTooltipIcon?: ReactNode;
    /** 折叠内容 */
    collapseContent?: ReactNode;
    /** 折叠容器样式 */
    collapseClassName?: string;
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
    /** 默认是否展开 */
    defaultCollapse?: boolean;
}

const MARGIN_WIDTH = 20 + 12;

//标题
export const Title: FC<TitleProps> = props => {
    const {
        title,
        subTitle,
        collapseContent,
        icon,
        link,
        size = 'medium',
        className,
        collapseClassName,
        titleTooltip,
        titoleTooltipIcon,
        placement,
        arrow,
        style,
        children,
        defaultCollapse
    } = props;

    const titleTextRef: {
        current: HTMLElement | null;
    } = useRef(null);

    const linkTextRef: {
        current: HTMLAnchorElement | null;
    } = useRef(null);

    const [descWith, setDescWith] = useState('calc(100% - 20px)');

    //cls
    const makeCls = clsx(`${$prefixCls}-title-content`, className, icon && `${$prefixCls}-title-content-${size}`);

    const calcDescWidth = (titleWidth: number, linkWidth: number) => {
        const width = titleWidth + linkWidth + MARGIN_WIDTH;
        setDescWith(`calc(100% - ${width}px)`);
    };

    useEffect(() => {
        const titleWidth = titleTextRef.current?.offsetWidth || 0;
        const linkWidth = linkTextRef.current?.offsetWidth || 0;
        calcDescWidth(titleWidth, linkWidth);
    }, [title, subTitle, link, collapseContent]);

    const cloCls = () => {
        return clsx(`${$prefixCls}-title-collapse`, collapseClassName);
    };

    const titleContent = () => {
        return (
            <div
                className={makeCls}
                style={style}
            >
                {icon ? <span className={`title-icon`}>{icon}</span> : <span className={`title-ink`} />}
                <span
                    className={`title-text`}
                    ref={titleTextRef}
                >
                    {title}
                    {titleTooltip && (
                        <Help
                            title={titleTooltip}
                            placement={placement}
                            arrow={arrow}
                        >
                            {titoleTooltipIcon}
                        </Help>
                    )}
                </span>
                {subTitle && (
                    <span
                        className={`title-subtext`}
                        style={{ maxWidth: descWith }}
                    >
                        <AutoTips>{subTitle}</AutoTips>
                    </span>
                )}
                {link && (
                    <a
                        className={`title-link`}
                        target={link.target || '_blank'}
                        href={link.href}
                        onClick={link.onClick}
                        ref={linkTextRef}
                    >
                        {link.text}
                    </a>
                )}
            </div>
        );
    };

    return (
        <div className={`${$prefixCls}-title`}>
            {collapseContent || children ? (
                <div>
                    <Collapse
                        className={cloCls()}
                        defaultActiveKey={defaultCollapse ? '1' : undefined}
                    >
                        <Panel
                            header={titleContent()}
                            key="1"
                        >
                            <div className={`${$prefixCls}-title-collapse-content`}>{children || collapseContent}</div>
                        </Panel>
                    </Collapse>
                </div>
            ) : (
                titleContent()
            )}
        </div>
    );
};

export default Title;
