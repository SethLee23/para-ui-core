import React, { useRef, useState } from 'react';
import { ColorChangeHandler, SketchPicker as RCPicker, SketchPickerProps } from 'react-color';
import clsx from 'clsx';
import { $prefixCls } from '../../GlobalContext/constant';
import { colorCardSketchList } from '../config';

import './index.scss';

interface IProps extends SketchPickerProps {
    /** 类名 */
    className?: string;
    // 显示清除按钮
    clear?: boolean;
    // 清除回调
    onClear?: () => void;
}
const SketchPicker = (props: IProps) => {
    const { onChange, clear, onClear, className = '' } = props;
    // 容器节点
    const wrapperRef: any = useRef(null);

    const onPickerChange: ColorChangeHandler = (color, event) => {
        const hex = color?.hex?.toUpperCase();
        // 找到标签上title属性为hex的元素
        const el = document.querySelector(`div[title="${hex}"]`);
        // 现移除el父元素下所有的active类名
        const parents = el?.parentElement?.parentElement?.parentElement;
        if (parents) {
            parents.querySelectorAll(`.active`)?.forEach(item => {
                item.classList.remove(`active`);
            });
        }
        // 为el元素添加active类名
        el?.classList.add(`active`);
        onChange && onChange(color, event);
    };

    const onClearCallback = () => {
        const elList: HTMLElement[] = wrapperRef?.current?.querySelectorAll(`.active`);
        if (elList?.length) {
            elList.forEach(item => {
                item.classList.remove(`active`);
            });
        }
        onClear && onClear();
    };

    return (
        <div
            ref={wrapperRef}
            className={clsx(`${$prefixCls}-sketch-picker`, className)}
        >
            <RCPicker
                width="100%"
                styles={{
                    default: {
                        picker: { padding: '0', boxShadow: 'unset' }
                    }
                }}
                presetColors={colorCardSketchList}
                {...props}
                onChange={onPickerChange}
            />
            {clear && (
                <div
                    className="square"
                    onClick={onClearCallback}
                ></div>
            )}
        </div>
    );
};

export default SketchPicker;
