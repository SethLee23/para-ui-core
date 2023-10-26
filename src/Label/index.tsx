/**
 * @author linhd
 * @date 2022/3/22 3:23 PM
 * @description 表单label
 */
import React, { FunctionComponent, ReactNode } from 'react';
import Help from '../Help';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

export interface LabelTooltipProps {
    /** 样式class */
    className?: string;
    /** 帮组className */
    helpClassName?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 配置提示信息 */
    tooltip?: ReactNode;
    /** 提示类型 图标 / 线 */
    tooltipType?: 'line' | 'icon';
    /** 提示信息icon */
    tooltipIcon?: ReactNode;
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

    [name: string]: any;
}

export interface LabelProps extends LabelTooltipProps {
    /** 是否必填 */
    required?: boolean;
    /** 标题 */
    label?: ReactNode;
    /** 标题提示,可用来自定义 */
    labelSign?: ReactNode;
    onClick?: (e: React.MouseEvent<HTMLLabelElement>) => void;

    [name: string]: any;
}

const Label: FunctionComponent<LabelProps> = (props: LabelProps) => {
    const {
        className,
        helpClassName,
        style,
        label,
        labelSign,
        required = false,
        tooltip,
        tooltipType = 'icon',
        placement,
        arrow,
        tooltipIcon,
        onClick,
        ...othersProps
    } = props;

    // 处理class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-label`;
        if (tooltipType) str += ` ${$prefixCls}-label-${tooltipType}`;
        if (tooltip) str += ` ${$prefixCls}-label-tooltip`;
        if (className) str += ` ${className}`;
        return str;
    };

    const onClickCom = (e: React.MouseEvent<HTMLLabelElement>) => {
        onClick && onClick(e);
    };

    return (
        <>
            {/* 图标提示 */}
            {tooltipType === 'icon' && (
                <label
                    className={handClass()}
                    style={style}
                    onClick={onClickCom}
                >
                    <>{label}</>
                    {required && <span className="label-required">*</span>}
                    {labelSign && <span>{labelSign}</span>}
                    {tooltip && (
                        <Help
                            title={tooltip}
                            placement={placement}
                            arrow={arrow}
                            className={helpClassName}
                            {...othersProps}
                        >
                            {tooltipIcon}
                        </Help>
                    )}
                </label>
            )}
            {/* 下划线 */}
            {tooltipType === 'line' && (
                <Help
                    title={tooltip || ''}
                    placement={placement}
                    arrow={arrow}
                    className={helpClassName}
                    {...othersProps}
                >
                    <label
                        className={handClass()}
                        style={style}
                        onClick={onClickCom}
                    >
                        <>{label}</>
                        {required && <span className="label-required">*</span>}
                        {labelSign && <span>{labelSign}</span>}
                    </label>
                </Help>
            )}
        </>
    );
};

export default Label;
