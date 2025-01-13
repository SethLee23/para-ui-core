/**
 * @author Hanz
 * @date 2022/1/11 上午10:15
 * @description tag
 */
import React, { FC, PropsWithChildren, useEffect, useRef, useState } from 'react';
import CloseIcon from '@para-ui/icons/Close';
import EditIcon from '@para-ui/icons/EditOutline';
import clsx from 'clsx';
import TagGroup, { TagGroupProps } from './TagGroup';
import { $prefixCls } from '../GlobalContext/constant';
import AutoTips from '../AutoTips';
import tinycolor from 'tinycolor2';
import useGlobalProps from "../Hooks/useGlobalProps";
import './index.scss';

//预设颜色类型
type PresetColorTypes = 'blue' | 'green' | 'yellow' | 'red';

type TagType = 'normal' | 'outline';

//tag属性
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** 标签是否描边 */
    type?: TagType;
    /** 颜色 */
    color?: string | PresetColorTypes;
    /** 可关闭 */
    closable?: boolean;
    /** 可编辑 */
    editable?: boolean;
    /** 关闭图标 */
    closeIcon?: React.ReactNode;
    /** 是否显示 */
    visible?: boolean;
    /** onclose */
    onClose?: (event: React.MouseEvent) => void;
    /** onclose */
    onEdit?: (event: React.MouseEvent) => void;
    /** 获取标签宽度 */
    getWidth?: (width: number) => void;
    /** 获取标签宽度 */
    tagChange?: (value: string) => void;
    /** 图标 */
    icon?: React.ReactNode;
    /** 标签最大宽度 */
    maxWidth?: number | string;
    /** cls */
    className?: string;
    /** 大小 */
    size?: 'small' | 'large';
    /** 编辑输入框样式 */
    editInputClassName?: string;
    /** 编辑输入框宽度 */
    editInputWidth?: number;
    /** 提示最大宽度 */
    tipMaxWidth?: number | string;
    /** 下边距 */
    marginBottom?: string;
    /** 右边距 */
    marginRight?: string;
}

//with children
export type TagPropsWithChild = PropsWithChildren<TagProps>;

//预设颜色列表
const PresetColors: string[] = ['blue', 'green', 'yellow', 'red'];

//tag
const InternalTag: FC<TagPropsWithChild> = (props: TagPropsWithChild) => {
    const {
        type = 'normal',
        className,
        children,
        icon,
        color,
        onClose,
        onEdit,
        getWidth,
        tagChange,
        editInputClassName,
        closeIcon,
        closable = false,
        editable = false,
        size = 'larage',
        maxWidth,
        style,
        visible: visibleTag,
        editInputWidth,
        tipMaxWidth,
        marginBottom,
        marginRight,
        ...restProps
    } = useGlobalProps<TagPropsWithChild>(props, 'TagGroup');

    const [visible, setVisible] = useState<boolean>(true); //显示tag
    const [inputVisible, setInputVisible] = useState<boolean>(false); //显示输入框
    const [inputValue, setInputValue] = useState<string>(''); // 编辑输入框的值
    const [inputWidth, setInputWidth] = useState<string>(''); // 编辑输入框的值
    const [closeIconEnter, setCloseIconEnter] = useState<boolean>(false); // 鼠标是否进入closeIcon
    const [editIconEnter, setEditIconEnter] = useState<boolean>(false); // 鼠标是否进入closeIcon
    const inputRef = useRef<HTMLInputElement>(); //input ref
    const tagRef = useRef<any>(); //tagRef ref

    useEffect(() => {
        if ('visible' in props) {
            setVisible(!!visibleTag);
        }
    }, [visibleTag]);

    useEffect(() => {
        if (!tagRef.current) return;
        const { offsetWidth } = tagRef.current;
        setInputWidth(offsetWidth);
        getWidth && getWidth(offsetWidth);
    }, [tagRef, inputVisible]);

    useEffect(() => {
        if (typeof children === 'string') {
            setInputValue(children);
        }
    }, [children]);

    //是否预设颜色
    const isPresetColor = (): boolean => {
        if (!color) return false;
        return PresetColors.includes(color);
    };

    //tag style
    const tagStyle = {
        color: color && !isPresetColor() ? color : undefined,
        backgroundColor: color && !isPresetColor() ? tinycolor(color).setAlpha(0.1).toRgbString() : undefined,
        borderColor: color && !isPresetColor() && type === 'outline' ? color : undefined,
        maxWidth,
        marginBottom,
        marginRight,
        ...style
    };

    //tag closeIcon style
    const closeIconStyle = {
        backgroundColor: closeIconEnter ? tinycolor(color).setAlpha(0.1).toRgbString() : undefined,
        borderRadius: '2px'
    };

    //tag editIcon style
    const editIconStyle = {
        backgroundColor: editIconEnter ? tinycolor(color).setAlpha(0.1).toRgbString() : undefined,
        marginRight: children ? (size === 'small'?'2px':'4px') : undefined,
        borderRadius: '2px'
    };

    //tag cls
    const tagClassName = clsx(
        `${$prefixCls}-tag`,
        `${$prefixCls}-tag-${type}`,
        `${$prefixCls}-tag-${size}`,
        className,
        {
            [`${$prefixCls}-tag-has-color`]: color,
            [`${$prefixCls}-tag-hidden`]: !visible,
            [`${$prefixCls}-tag-${color}`]: isPresetColor()
        }
    );

    //tag close click
    const handleCloseClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onClose?.(e);
        setCloseIconEnter(false);
        if (e.defaultPrevented) {
            return;
        }
        if (!('visible' in props)) {
            setVisible(false);
        }
    };

    const handleCloseEnter = () => {
        setCloseIconEnter(true);
    };

    const handleCloseLeave = () => {
        setCloseIconEnter(false);
    };

    const handleEditEnter = () => {
        setEditIconEnter(true);
    };

    const handleEditLeave = () => {
        setEditIconEnter(false);
    };

    const handleEditClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        onEdit && onEdit(e);
        if (e.defaultPrevented) {
            return;
        }
        setEditIconEnter(false);
        // 显示输入框
        setInputVisible(true);
    };

    //渲染close icon
    const renderCloseIcon = () => {
        if (!closable) return null;
        return closeIcon ? (
            <span
                className={'tag-close-icon'}
                style={closeIconStyle}
                onClick={handleCloseClick}
                onMouseEnter={handleCloseEnter}
                onMouseLeave={handleCloseLeave}
            >
                {closeIcon}
            </span>
        ) : (
            <CloseIcon
                className={'tag-close-icon'}
                style={closeIconStyle}
                onClick={handleCloseClick}
                onMouseEnter={handleCloseEnter}
                onMouseLeave={handleCloseLeave}
            />
        );
    };

    // 渲染前缀icon
    const renderPrefixIcon = () => {
        return (
            (editable || icon) && (
                <span
                    className={`tag-edit-icon ${icon?"tag-custom-icon":''}`}
                    style={editIconStyle}
                    onMouseEnter={handleEditEnter}
                    onMouseLeave={handleEditLeave}
                >
                    {editable ? (
                        <EditIcon
                            onMouseEnter={handleEditEnter}
                            onMouseLeave={handleEditLeave}
                            className={'tag-edit-icon'}
                            onClick={handleEditClick}
                        />
                    ) : (
                        <>{icon}</>
                    )}
                </span>
            )
        );
    };

    //input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        tagChange && tagChange(e.target.value);
    };

    //input confirm
    const handleInputConfirm = () => {
        setInputVisible(false);
    };

    //input enter
    const handleInputEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.keyCode === 13 || e.which === 13) {
            handleInputConfirm();
        }
    };

    //
    const renderNewInput = () => {
        const inputCls = clsx(`${$prefixCls}-tag-edit-input`, editInputClassName);
        return (
            <input
                style={{
                    width: editInputWidth || inputWidth,
                    minWidth: inputWidth,
                    marginBottom,
                    marginRight
                }}
                type="text"
                autoFocus
                ref={inputRef as any}
                className={inputCls}
                value={inputValue}
                onChange={handleInputChange}
                onBlur={handleInputConfirm}
                onKeyDown={handleInputEnter}
            />
        );
    };

    return (
        <>
            {inputVisible ? (
                renderNewInput()
            ) : (
                <span
                    {...restProps}
                    className={tagClassName}
                    style={tagStyle}
                    ref={tagRef}
                >
                    {renderPrefixIcon()}
                    {children && (
                        <AutoTips tipMaxWidth={tipMaxWidth}>
                            <span className="tag-text">{inputValue || children}</span>
                        </AutoTips>
                    )}
                    {renderCloseIcon()}
                </span>
            )}
        </>
    );
};

type mergedTagType = typeof InternalTag & {};

export type { TagGroupProps };
export { TagGroup };

export const Tag = InternalTag as mergedTagType;
export default Tag;
