/**
 * @author linhd
 * @date 2021/8/11 16:10
 * @description 搜索框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode} from 'react';
import TextField from '../TextField';
import Button from '../Button';
import SearchIcon from '@para-ui/icons/Search';
import {$prefixCls} from '../GlobalContext/constant';

import './index.scss';

export interface SearchProps {
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 尺寸 小/中/大 */
    size?: 'small' | 'medium' | 'large';
    /** 输入框placeholder */
    placeholder?: ReactNode;
    /** 默认值 不受控 */
    defaultValue?: string;
    /** 输入框值 */
    value?: string;
    /** 是否显示按钮 */
    showBtn?: boolean,
    /** 按钮位置 分离/内置 */
    btnType?: 'outside' | 'inside';
    /** 按钮文本 */
    btnText?: ReactNode;
    /** 按钮图标 */
    btnIcon?: ReactNode;
    /** 输入框右侧图标 */
    rightIcon?: ReactNode;
    /** 一直存在右侧图标 */
    rightIconExist?: boolean;
    /** 是否显示输入框右侧图标 */
    showRightIcon?: boolean;
    /** 是否显示清空按钮 */
    allowClear?: boolean;
    /** 改变值 */
    onChange?: (val: string, event: React.ChangeEvent<HTMLInputElement>) => void;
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
    /** 点击输入框右侧按钮 */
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
        btnType = 'outside',
        showBtn = true,
        btnIcon,
        btnText = '',
        placeholder = '',
        defaultValue,
        value,
        rightIcon,
        showRightIcon = true,
        allowClear = true,
        rightIconExist = false,
        onChange,
        onBlur,
        onFocus,
        onKeydown,
        onKeyUp,
        onClickBtn,
        onClickRightIcon,
        onEnter,
        onClear,
        otherProps
    } = props;
    const [valueCom, setValueCom] = useState<string>('');

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            setValueCom(props.defaultValue);
        }
    }, [])

    // 监听value
    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value])

    /**
     * 输入框右侧按钮
     * @return {ReactNode}
     */
    const clearIcon = () => {
        if (!showRightIcon) return '';
        if (rightIcon) return rightIcon;
    }

    /**
     * 搜索按钮图标
     * @return {ReactNode}
     */
    const searchBtnIcon = () => {
        if (btnIcon) return btnIcon;
        return <SearchIcon />
    }

    /**
     * 点击输入框右侧按钮
     */
    const clickRightIcon = () => {
        let val: string = valueCom;
        // 显示右侧图标 且 没有自定义右侧图标 为清空按钮
        if (showRightIcon && !rightIcon) {
            if (props.value === undefined) {
                val = '';
                setValueCom('');
            }
        }
        onClickRightIcon && onClickRightIcon(val);
    }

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
    }

    /**
     * 点击按钮
     */
    const clickBtn = () => {
        onClickBtn && onClickBtn(valueCom);
    }

    /**
     * 内置按钮
     * */
    const buttonDom = () => {
        if (showBtn && btnType === 'inside') {
            return (
                <Button
                    className={'search-button'}
                    size={size}
                    startIcon={searchBtnIcon()}
                    variant={'outlined'}
                    onClick={clickBtn}
                >{btnText}</Button>
            )
        }
        return undefined;
    }

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = `${$prefixCls}-search`;
        if (className) str += ' ' + className;
        if (size) str += ` ${$prefixCls}-search-${size}`;
        if (btnType) str += ` ${$prefixCls}-search-${btnType}`;
        if (showBtn) str += ` ${$prefixCls}-search-showbtn`;
        if (btnText) str += ` ${$prefixCls}-search-btntext`;
        else str += ` ${$prefixCls}-search-no-btntext`;
        if (valueCom) str += ` ${$prefixCls}-search-value`;
        if (rightIconExist) str += ` ${$prefixCls}-search-right-icon-exist`;
        return str;
    }

    const handValue = () => {
        if (props.value === undefined) {
            return valueCom;
        }
        return value;
    }

    return (
        <div className={handClass()} style={style}>
            <TextField
                className="search-text-field"
                size={size}
                placeholder={placeholder}
                value={handValue()}
                rightIcon={clearIcon()}
                hideErrorDom={true}
                onClickIcon={clickRightIcon}
                onChange={changeInput}
                onBlur={onBlur}
                onFocus={onFocus}
                onKeydown={onKeydown}
                onKeyUp={onKeyUp}
                onEnter={onEnter}
                autoComplete="new-password"
                addonAfter={buttonDom()}
                allowClear={allowClear}
                onClear={onClear}
                {...otherProps}
            />
            {
                showBtn && btnType === 'outside' && <Button
                    className={'search-button'}
                    size={size}
                    startIcon={searchBtnIcon()}
                    variant={'contained'}
                    onClick={clickBtn}
                >{btnText}</Button>
            }
        </div>
    );
}

export default Search;
