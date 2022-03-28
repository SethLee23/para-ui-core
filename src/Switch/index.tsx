/**
 * @author Hanz
 * @date 2021/8/5
 * @description switch 开关
 */
import React, {FunctionComponent, ReactNode} from 'react';
import RcSwitch from 'rc-switch';
import clsx from "clsx";
import LoadingOutlined from '@para-ui/icons/LoadingF';
import Label, {LabelTooltipProps} from '../Label';
import "./index.scss";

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
     * 自动获得焦点
     */
    autoFocus?: boolean;
    /**
     * 紧凑型开关
     */
    compact?: boolean;
    /**
     * 标题
     */
    label?: ReactNode;
    /**
     * 帮助提示
     */
    labelTooltip?: LabelTooltipProps;
    /**
     * 标题位置
     */
    labelPlacement?: 'top' | 'bottom' | 'start' | 'end';
}


//Switch 开关
export const Switch: FunctionComponent<SwitchProps> = (props: SwitchProps) => {
    const {
        compact,
        size = 'default',
        loading,
        disabled,
        className,
        label,
        labelTooltip,
        labelPlacement = 'top',
        ...restProps
    } = props;

    //cls
    const classes = clsx('paraui-switch',
        {
            // 'paraui-switch-small': size === 'small',
            'paraui-switch-loading': loading,
            // 'paraui-switch-compact': compact
        },
        className
    );
    //label cls
    const labelClasses = clsx('paraui-switch-label', `paraui-switch-label-${labelPlacement}`);
    //loading circle
    const loadingIcon = (
        <div className={'paraui-switch-handle'}>
            {loading && <LoadingOutlined className={'paraui-switch-loading-icon'}/>}
        </div>
    );

    if (label) {
        return (
            <span className={labelClasses}>
                <RcSwitch
                    {...restProps}
                    prefixCls={'paraui-switch'}
                    className={classes}
                    disabled={disabled || loading}
                    loadingIcon={loadingIcon}
                />
                <Label label={label}
                       {...labelTooltip}
                       className={'paraui-switch-text'}
                />
            </span>
        );
    }

    return (
        <RcSwitch
            {...restProps}
            prefixCls={'paraui-switch'}
            className={classes}
            disabled={disabled || loading}
            loadingIcon={loadingIcon}
        />
    );
};

export default Switch;
