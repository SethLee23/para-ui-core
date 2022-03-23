/**
 * @author linhd
 * @date 2022/3/22 3:23 PM
 * @description 表单label
 */
import React, {FunctionComponent, ReactNode} from 'react';
import Help from '../Help';
import './index.scss';

export interface LabelTooltipProps {
    /** 样式class */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 配置提示信息 */
    tooltip?: ReactNode;
    /** 提示类型 图标 / 线 */
    tooltipType?: 'line' | 'icon';
    /** 提示信息icon */
    tooltipIcon?: ReactNode;
    /** 帮组提示方向 */
    placement?: 'bottom-end'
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

    [name: string]: any;
}

const Label: FunctionComponent<LabelProps> = (props: LabelProps) => {
    const {
        className,
        style,
        label,
        labelSign,
        required = false,
        tooltip,
        tooltipType = 'icon',
        placement,
        arrow = false,
        tooltipIcon
    } = props;

    // 处理提示方向
    const handPlacement = () => {
        if (placement) return placement;
        if (tooltipType === 'line') return 'bottom';
        return 'right-start';
    }

    // 处理class
    const handClass = (): string => {
        let str: string = 'paraui-label';
        if (tooltipType) str += ' paraui-label-' + tooltipType;
        if (tooltip) str += ' paraui-label-tooltip';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <>
            {/* 图标提示 */}
            {
                tooltipType === 'icon' && (
                    <label className={handClass()} style={style}>
                        <>{label}</>
                        {required && <span className="paraui-label-required">*</span>}
                        {labelSign && <span>{labelSign}</span>}
                        {tooltip && <Help
                            title={tooltip}
                            placement={handPlacement()}
                            arrow={arrow}
                        >{tooltipIcon}</Help>}
                    </label>
                )
            }
            {/* 下划线 */}
            {
                tooltipType === 'line' && (
                    <Help
                        title={tooltip || ''}
                        placement={handPlacement()}
                        arrow={arrow}
                    >
                        <label className={handClass()} style={style}>
                            <>{label}</>
                            {required && <span className="paraui-label-required">*</span>}
                            {labelSign && <span>{labelSign}</span>}
                        </label>
                    </Help>
                )
            }
        </>
    )
}

export default Label;
