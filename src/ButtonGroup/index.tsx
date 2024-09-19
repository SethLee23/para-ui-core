/**
 * @author Hanz
 * @date 2021/8/4 上午10:21
 * @description 按钮组
 */
import React, { FunctionComponent, ReactNode } from 'react';
import Button, { ButtonProps } from '../Button';
import Tooltip from '../Tooltip';
import clsx from 'clsx';
import Forbid from '@para-ui/icons/Forbid';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

//按钮属性
export interface ButtonItem extends ButtonProps {
    /** 图标*/
    icon?: ReactNode;
    /** 文本*/
    text?: ReactNode;

    [key: string]: any;
}

//按钮组属性
export interface ButtonGroupProps {
    /** 按钮组模式 */
    mode?: 'icon' | 'iconSplit' | 'text';
    /** 布局 */
    layout?: 'horizontal' | 'vertical';
    /** 按钮组数据 */
    data: ButtonItem[];
    /** cls */
    className?: string;
    /** 显示tooltip */
    showToolTip?: boolean;
    /** 显示icon，仅在text模式下生效 */
    showIcon?: boolean;
    /** 禁用按钮组 */
    disabled?: boolean;
    /**自定义样式*/
    style?: React.CSSProperties;
    /** onClick */
    onClick?: (item: ButtonItem, event?: React.MouseEvent) => void;
}

//按钮组
export const ButtonGroup: FunctionComponent<ButtonGroupProps> = (props: ButtonGroupProps) => {
    const {
        mode = 'icon',
        layout = 'horizontal',
        data = [],
        showIcon,
        className,
        showToolTip = false,
        onClick,
        disabled = false,
        style
    } = props;

    //tooltip title
    // const generateTooltipTitle = (disabled: boolean, title: ReactNode) => {
    //     if (disabled && title) {
    //         const svgObj = { marginRight: '4px', fontSize: '11px', color: 'inherit' };
    //         return (
    //             <span>
    //                 <Forbid style={svgObj} />
    //                 {title}
    //             </span>
    //         );
    //     }
    //     return title;
    // };

    const getPlaceholder = (index: number) => {
        if (index === 0) return null;
        if (mode === 'icon') return null;
        if (mode === 'text' && layout === 'horizontal') {
            return <div className={`split-line`} />;
        }
        return <div className="btn-padding"></div>;
    };

    //渲染按钮组
    const renderButtonGroup = () => {
        if (!data || !data.length) return null;
        return data.map((item: ButtonItem, index: number) => {
            let { disabled: _disabled } = item;
            if (typeof _disabled === 'undefined') {
                _disabled = disabled;
                item.disabled = disabled;
            }
            return (
                <div
                    className="button-group-item"
                    key={index}
                >
                    {getPlaceholder(index)}
                    {generateButton(item)}
                </div>
            );
        });
    };

    //按钮组点击
    const handleClickBubble = (data: ButtonItem) => (evt: React.MouseEvent) => {
        onClick?.(data, evt);
    };

    //生成按钮
    const generateButton = (data: ButtonItem) => {
        const { text, icon, toolTipTitle, ...rest } = data ?? {};
        const toolTip = toolTipTitle ? toolTipTitle : showToolTip ? text : undefined;
        switch (mode) {
            case 'text':
                return (
                    <Button
                        onClick={handleClickBubble(data)}
                        variant={'text'}
                        size={'small'}
                        toolTipTitle={toolTip}
                        {...rest}
                    >
                        {showIcon && <span className="text-icon">{icon}</span>}
                        {text}
                    </Button>
                );
            case 'icon':
                return (
                    <Button.IconButton
                        onClick={handleClickBubble(data)}
                        variant={'outlined'}
                        toolTipTitle={toolTip}
                        {...rest}
                    >
                        {icon}
                    </Button.IconButton>
                );
            case 'iconSplit':
                return (
                    <Button.IconButton
                        onClick={handleClickBubble(data)}
                        variant={'outlined'}
                        toolTipTitle={toolTip}
                        {...rest}
                    >
                        {icon}
                    </Button.IconButton>
                );
        }
    };

    return (
        <div
            className={clsx(
                `${$prefixCls}-button-group`,
                `${$prefixCls}-button-group-${mode}`,
                `layout-${layout}`,
                className,
                {
                    [`${$prefixCls}-button-group-tooltip`]: showToolTip
                }
            )}
            style={style}
        >
            {renderButtonGroup()}
        </div>
    );
};

export default ButtonGroup;
