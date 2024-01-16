/**
 * @author linhd
 * @date 2021/8/11 16:10
 * @description 搜索框
 */
import React, { FunctionComponent, useState, useEffect, ReactNode } from 'react';
import TextField from '../TextField';
import SearchIcon from '@para-ui/icons/Search';
import { $prefixCls } from '../GlobalContext/constant';

import './index.scss';

export interface SearchProps {
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 尺寸 小/中/大 */
    size?: 'small' | 'medium' | 'large';
    /** 圆角 */
    radius?: boolean;
    /** 输入框placeholder */
    placeholder?: ReactNode;
    /** 默认值 不受控 */
    defaultValue?: string;
    /** 输入框值 */
    value?: string;
    /** 是否显示清空按钮 */
    allowClear?: boolean;
    /** 改变值 */
    onChange?: (val: string, event: React.ChangeEvent<HTMLInputElement> | null) => void;
    /** 失去焦点 */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** 得到焦点 */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** 键盘按下 */
    onKeydown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    /** 键盘抬起 */
    onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    /** 点击按钮 */
    onClickBtn?: (val: string) => void;
    /** 点击输入框右侧按钮，不建议使用，请使用 onClickBtn */
    onClickRightIcon?: (val: string) => void;
    /** 点击清空内容回调 */
    onClear?: () => void;
    /** 回车事件 */
    onEnter?: (event: React.KeyboardEvent<HTMLInputElement>) => void;

    [name: string]: any;
}

export const Search: FunctionComponent<SearchProps> = (props: SearchProps) => {
    const {
        className = '',
        style,
        size = 'large',
        radius = false,
        placeholder = '',
        value,
        rightIcon,
        allowClear = true,
        onChange,
        onBlur,
        onFocus,
        onKeydown,
        onKeyUp,
        onClickBtn,
        onEnter,
        onClear,
        otherProps
    } = props;
    const [valueCom, setValueCom] = useState<string>('');

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            setValueCom(props.defaultValue);
        }
    }, []);

    // 监听value
    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value]);

    /**
     * 输入框右侧按钮
     * @return {ReactNode}
     */
    const clearIcon = () => {
        if (rightIcon) return rightIcon;
        return <SearchIcon />;
    };

    /**
     * 点击输入框右侧按钮
     */
    const clickRightIcon = () => {
        if (onClickBtn || props.onClickRightIcon) {
            onClickBtn?.(valueCom);
            props.onClickRightIcon?.(valueCom);
            return;
        }
        onChange && onChange(valueCom, null);
    };

    /**
     * 改变输入框
     * @param event {React.ChangeEvent<HTMLInputElement>} 元素
     */
    const changeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const val: string = event.target.value;
        if (props.value === undefined) {
            setValueCom(val);
        }
        onChange && onChange(val, event);
    };

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = `${$prefixCls}-search`;
        if (className) str += ` ${className}`;
        if (size) str += ` ${$prefixCls}-search-${size}`;
        if (radius) str += ` ${$prefixCls}-search-radius`;
        return str;
    };

    const handValue = () => {
        if (props.value === undefined) {
            return valueCom;
        }
        return value;
    };

    return (
        <div
            className={handClass()}
            style={style}
        >
            <TextField
                className="search-text-field"
                size={size}
                placeholder={placeholder}
                value={handValue()}
                rightIcon={clearIcon()}
                onClickIcon={clickRightIcon}
                hideErrorDom={true}
                onChange={changeInput}
                onBlur={onBlur}
                onFocus={onFocus}
                onKeydown={onKeydown}
                onKeyUp={onKeyUp}
                onEnter={onEnter}
                autoComplete="new-password"
                allowClear={allowClear}
                onClear={onClear}
                {...otherProps}
            />
        </div>
    );
};

export default Search;
