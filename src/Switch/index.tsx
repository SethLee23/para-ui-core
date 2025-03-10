/**
 * @author Hanz
 * @date 2021/8/5
 * @description switch 开关
 */
import LoadingOutlined from '@para-ui/icons/LoadingF';
import RcSwitch from 'rc-switch';
import clsx from 'clsx';
import React, { FunctionComponent, ReactNode, useEffect } from 'react';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import Label, { LabelTooltipProps } from '../Label';
import Tooltip, { TooltipProps } from '../Tooltip';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import './index.scss';

type SwitchChangeEventHandler = (checked: boolean, event: React.MouseEvent | React.KeyboardEvent) => void;
type SwitchClickEventHandler = SwitchChangeEventHandler;

//switch props
export interface SwitchProps {
    /**
     * 开关大小
     */
    size?: 'small' | 'default';
    /**
     * 类名
     */
    className?: string;
    /**
     * style
     */
    style?: React.CSSProperties;
    /**
     * 是否选中
     */
    checked?: boolean;
    /**
     * 默认是否选中
     */
    defaultChecked?: boolean;
    /**
     * 变化时回调函数
     */
    onChange?: SwitchChangeEventHandler;
    /**
     * 点击时回调函数
     */
    onClick?: SwitchClickEventHandler;
    /**
     * 选中的是内容
     */
    checkedChildren?: React.ReactNode;
    /**
     * 非选中时内容
     */
    unCheckedChildren?: React.ReactNode;
    /**
     * 是否禁用
     */
    disabled?: boolean;
    /**
     * 是否显示loading
     */
    loading?: boolean;
    /**
     * loading帮助提示文案
     */
    loadingTitle?: string;
    /**
     * 自动获得焦点
     */
    autoFocus?: boolean;
    /**
     * 标题
     */
    label?: ReactNode;
    /**
     * 描述
     */
    desc?: ReactNode;
    /**
     * 描述是否必填
     */
    required?: boolean;
    /**
     * 标题帮助提示
     */
    labelTooltip?: LabelTooltipProps;
    /**
     * 描述帮助提示
     */
    descTooltip?: LabelTooltipProps;
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /**
     * 标题位置
     */
    labelPlacement?: 'top' | 'bottom' | 'start' | 'end';
    /**
     * 描述位置
     */
    descPlacement?: 'start' | 'end';
    /**
     * 辅助文本
     */
    supText?: ReactNode;
    /**
     * 是否显示错误
     */
    error?: boolean;
}

//Switch 开关
export const Switch: FunctionComponent<SwitchProps> = (props: SwitchProps) => {
    const intl = useFormatMessage('Switch', localeJson);
    const {
        size = 'default',
        loading,
        disabled,
        className,
        label,
        required = false,
        desc,
        labelTooltip,
        descTooltip,
        disabledTooltip,
        loadingTitle = intl({ id: 'ing' }),
        labelPlacement = 'top',
        descPlacement = 'start',
        supText,
        error,
        ...restProps
    } = props;

    //cls
    const classes = clsx(
        `${$prefixCls}-switch`,
        {
            // [`${$prefixCls}-switch-small`]: size === 'small',
            [`${$prefixCls}-switch-loading`]: loading,
            [`${$prefixCls}-switch-disabled`]: disabled
        },
        className
    );
    //label cls
    const labelClasses = clsx(
        `${$prefixCls}-switch-label`,
        `${$prefixCls}-switch-label-${labelPlacement}`,
        `${$prefixCls}-switch-desc-${descPlacement}`
    );

    //loading circle
    const loadingIcon = (
        <div className={`${$rcPrefixCls}-switch-handle`}>
            {loading && <LoadingOutlined className={`${$rcPrefixCls}-switch-loading-icon`} />}
        </div>
    );

    // 开关
    const renderSwitch = () => {
        return disabled && disabledTooltip ? (
            <Tooltip
                disabled
                {...disabledTooltip}
            >
                <div className={`${$rcPrefixCls}-label-box`}>
                    {
                        <RcSwitch
                            className={classes}
                            {...restProps}
                            prefixCls={`${$rcPrefixCls}-switch`}
                            disabled={disabled || loading}
                            loadingIcon={loadingIcon}
                        />
                    }
                    {supText && <span className="sup-text">{supText}</span>}
                </div>
            </Tooltip>
        ) : (
            <>
                {loadingTitle && loading ? (
                    <Tooltip
                        disabled
                        title={loadingTitle}
                    >
                        <div className={`${$rcPrefixCls}-label-box`}>
                            <RcSwitch
                                {...restProps}
                                prefixCls={`${$rcPrefixCls}-switch`}
                                className={classes}
                                disabled={disabled || loading}
                                loadingIcon={loadingIcon}
                            />
                            {supText && <span className="sup-text">{supText}</span>}
                        </div>
                    </Tooltip>
                ) : (
                    <div className={`${$rcPrefixCls}-label-box`}>
                        <RcSwitch
                            {...restProps}
                            prefixCls={`${$rcPrefixCls}-switch`}
                            className={classes}
                            disabled={disabled || loading}
                            loadingIcon={loadingIcon}
                        />
                        {supText && <span className="sup-text">{supText}</span>}
                    </div>
                )}
            </>
        );
    };

    if (label || desc) {
        return (
            <span className={labelClasses}>
                {desc && (
                    <Label
                        label={desc}
                        required={required}
                        {...descTooltip}
                        className={`${$rcPrefixCls}-desc-text ${disabled ? `${$rcPrefixCls}-disabled-text` : ''}`}
                    />
                )}
                <span className={`${$prefixCls}-label-text-container`}>
                    {label && (
                        <Label
                            label={label}
                            required={required}
                            {...labelTooltip}
                            className={`${$rcPrefixCls}-switch-text ${disabled ? `${$rcPrefixCls}-disabled-text` : ''}`}
                        />
                    )}
                    {renderSwitch()}
                </span>
            </span>
        );
    }

    return renderSwitch();
};

export default Switch;
