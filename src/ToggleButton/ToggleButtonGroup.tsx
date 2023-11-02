/**
 * @author Hanz
 * @date 2021/11/23 上午11:17
 * @description toggle button group
 */
import React, { FunctionComponent } from 'react';
import ToggleButton from './index';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

export type ToggleButtonItemProps = {
    label: string;
    value: any;
    selected?: boolean;
    disabled?: boolean;
    toolTipTitle?: NonNullable<React.ReactNode>;
    className?: string;
};

//切换按钮组属性
export interface ToggleButtonGroupProps {
    type?: 'text' | 'outlined';
    /**
     * 类名
     */
    className?: string;
    /**
     * 样式
     */
    style?: React.CSSProperties;
    /**
     * 是否互斥
     */
    exclusive?: boolean;
    /**
     * 是否可切换选中项
     */
    toggleable?: boolean;
    /**
     * 按钮组value
     */
    value?: any;
    /**
     * 按钮组数据源
     */
    data?: ToggleButtonItemProps[];
    /**
     * value变化时回调
     * @param event
     * @param value
     */
    onChange?: (event: React.MouseEvent, value: any) => void;
}

//切换按钮组
const ToggleButtonGroup: FunctionComponent<ToggleButtonGroupProps> = props => {
    let { type = 'outlined', className, style, exclusive = false, toggleable = true, data, value, onChange } = props;

    if (type === 'text' && !('exclusive' in props)) {
        exclusive = true;
    }
    const makeCls = clsx(`${$prefixCls}-togglebutton-group`, className, {
        [`${$prefixCls}-togglebutton-group-text`]: type === 'text'
    });

    //多选
    const handleChange = (evt: React.MouseEvent, buttonValue: any) => {
        if (!onChange) return;
        if (!Array.isArray(value)) {
            return;
        }
        const index = value && value?.indexOf(buttonValue);
        let newValue;
        if (value && index >= 0) {
            newValue = value.slice();
            newValue.splice(index, 1);
        } else {
            newValue = value ? value.concat(buttonValue) : [buttonValue];
        }
        onChange(evt, newValue);
    };

    //单选
    const handleExclusiveChange = (evt: React.MouseEvent, buttonValue: any) => {
        if (!onChange) return;
        if (!toggleable) {
            if (value === buttonValue) return;
            onChange(evt, buttonValue);
            return;
        }
        onChange(evt, value === buttonValue ? null : buttonValue);
    };

    //是否选中
    const hasValueSelected = (value: any, candidate: any) => {
        if (candidate === undefined || value === undefined) return false;
        if (Array.isArray(candidate)) {
            return candidate.includes(value);
        }
        return value === candidate;
    };

    //渲染组
    const renderGroup = () => {
        if (!data || !data?.length) return null;
        return data.map((item: ToggleButtonItemProps, idx: number) => {
            const { label, selected, ...rest } = item;
            const hasSelected: boolean = selected === undefined ? hasValueSelected(rest.value, value) : selected;
            return (
                <div className='toggle-button-item' key={idx}>
                    <ToggleButton
                        {...rest}
                        style={style}
                        selected={hasSelected}
                        autoToolTipOverflow={type !== 'text'}
                        variant={type === 'text' ? 'text' : 'outlined'}
                        onClick={exclusive ? handleExclusiveChange : handleChange}
                        exclusive={exclusive}
                    >
                        {label}
                    </ToggleButton>
                </div>
            );
        });
    };

    return <div className={makeCls}>{renderGroup()}</div>;
};

export default ToggleButtonGroup;
