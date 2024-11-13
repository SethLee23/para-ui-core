/**
 * @author linhd
 * @date 2024/9/11 10:46
 * @description 结果
 */
import React, {FunctionComponent, ReactNode} from 'react';
import clsx from "clsx";
import AutoTips from "../AutoTips";
import Check from "@para-ui/icons/Check";
import Close from "@para-ui/icons/Close";
import Loading from "@para-ui/icons/Loading";
import {$prefixCls} from "../GlobalContext/constant";

import './index.scss';

interface ResultProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 状态 */
    status?: 'success' | 'error' | 'loading';
    /** 插画 */
    icon?: ReactNode;
    /** 标题 */
    title?: ReactNode;
    /** 副标题 */
    subTitle?: ReactNode;
    /** 底部 */
    footer?: ReactNode;
}

const iconMapping = {
    success: <Check />,
    error: <Close />,
    loading: <Loading />
}

export const Result: FunctionComponent<ResultProps> = (props: ResultProps) => {
    const {
        className,
        style,
        status,
        icon,
        title,
        subTitle,
        footer
    } = props;

    const handleIcon = () => {
        if (icon) {
            return (
                <div className={'icon-box'}>
                    {icon}
                </div>
            )
        }
        if (status) {
            return (
                <div className={'icon-box'}>
                    <div className={'icon-bg'}>
                        {iconMapping[status]}
                    </div>
                </div>
            )
        }
    }

    const handleTitle = () => {
        if (title) {
            return (
                <div className={'title'}>
                    <AutoTips>{title}</AutoTips>
                </div>
            )
        }
    }

    const handleSubTitle = () => {
        if (subTitle) {
            return (
                <div className={'sub-title'}>
                    {subTitle}
                </div>
            )
        }
    }

    const handleFooter = () => {
        if (footer) {
            return (
                <div className={'footer'}>
                    {footer}
                </div>
            )
        }
    }

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-result`,
                {
                    [`${$prefixCls}-result-${status}`]: status
                }
            )}
            style={style}
        >
            {handleIcon()}
            {handleTitle()}
            {handleSubTitle()}
            {handleFooter()}
        </div>
    )
}

export default Result
